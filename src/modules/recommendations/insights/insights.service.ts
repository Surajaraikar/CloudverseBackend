import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import { ZonesService } from '../../cloud-resources/ce/zones/zones.service'
import { Integration } from '@prisma/client'
import { google as googleapis } from 'googleapis'
import { GCP_API_SCOPES } from '@common/enums/gcp-api-scopes.enum'
import { GCPRecommenderInsights } from '@common/constants/recommenders.constant'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { JobInfoService } from '../../job-info/job-info.service'
import moment from 'moment'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { DISCOVERY_JOB_TIMEOUT_MINUTES } from '@common/constants/job-timeout.constant'
import { RecommenderInsightFactory } from '../factories/recommender-insight.factory'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { RecommenderInsightCreateInterface } from '@common/interfaces/recommender-insight.interface'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'

const recommender = googleapis.recommender('v1')

@Injectable()
export class InsightsService {
  private logger = new Logger(InsightsService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly zones: ZonesService,
    private readonly jobInfo: JobInfoService,
    private readonly recommenderInsightFactory: RecommenderInsightFactory,
  ) {}

  private static buildProjectInsightTypes(
    projectId: string,
    location: string,
    insightTypeId: GCPRecommenderInsights,
  ) {
    return `projects/${projectId}/locations/${location}/insightTypes/${insightTypeId}`
  }

  async syncByIntegrationId(orgId: number, integrationId: number) {
    const integration = await this.prisma.integration.findFirst({
      where: { id: integrationId, orgId, isDeleted: false },
    })
    if (!integration) {
      throw new BadRequestException(
        `Insights Sync By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${integrationId}`,
      )
    }
    await this.syncAll(integration)
    return {
      message: 'Synced insights successfully',
    }
  }

  async syncAll(integration: Integration) {
    const { id: integrationId } = integration
    const jobInfos = await this.jobInfo.findAll({
      where: {
        integrationId: { equals: integrationId },
        isDeleted: { equals: false },
        resourceType: {
          is: {
            category: {
              is: {
                name: {
                  equals: ResourceCategoryEnum.RECOMMENDER_INSIGHT,
                },
              },
            },
          },
        },
      },
    })

    for (const job of jobInfos) {
      // Handle timeout
      const lastUpdatedAtJobFromNowInMinutes =
        moment.utc().diff(job.updatedAt) / 60000
      if (
        job.status === JobStatus.IN_PROGRESS &&
        lastUpdatedAtJobFromNowInMinutes >= DISCOVERY_JOB_TIMEOUT_MINUTES
      ) {
        await this.prisma.jobInfo.update({
          where: {
            id: job.id,
          },
          data: {
            status: JobStatus.ERROR,
          },
        })
      }

      if (
        job.status != JobStatus.IN_PROGRESS ||
        lastUpdatedAtJobFromNowInMinutes >= DISCOVERY_JOB_TIMEOUT_MINUTES
      ) {
        const {
          id: jobId,
          resourceType: { name },
        } = job
        const service = this.recommenderInsightFactory.getCloudService(name)
        if (service) {
          try {
            await this.jobInfo.update({
              where: { id: jobId },
              data: { status: { set: JobStatus.IN_PROGRESS } },
            })
          } catch (e) {
            this.logger.error(
              `Job ${jobId} failed to update status to IN_PROGRESS. Integration: ${integration.id} - ${integration.provider}.`,
            )
          }
          await this.resolveJob(jobId, integration, service).catch((err) =>
            this.logger.error(err),
          )
        }
      }
    }
  }

  async fetchAll(
    integration: Partial<Integration> | Integration,
    insightTypeId: GCPRecommenderInsights,
  ) {
    const auth = new googleapis.auth.GoogleAuth({
      scopes: [GCP_API_SCOPES.CLOUD_PLATFORM],
    })
    const authClient = await auth.getClient()
    googleapis.options({ auth: authClient })
    const zones = await this.zones.fetchAllFromCache(integration)
    const insightsAllZones: any[] = []
    for (const zone of zones) {
      const parent = InsightsService.buildProjectInsightTypes(
        integration.cloudIdentity,
        zone,
        insightTypeId,
      )
      const response =
        await recommender.projects.locations.insightTypes.insights.list({
          parent,
          auth: authClient,
        })
      insightsAllZones.push(...response.data.insights)
    }
    return insightsAllZones
  }

  private async resolveJob(
    jobId: number,
    integration: Integration,
    service: RecommenderInterface,
  ) {
    // Update status job -> IN_PROGRESS
    await this.jobInfo.update({
      where: { id: jobId },
      data: { status: { set: JobStatus.IN_PROGRESS } },
    })

    const { orgId } = integration
    let jobStatus = JobStatus.ERROR
    try {
      const insights = await service.fetchAll(jobId, integration)

      await this.syncToDb(orgId, jobId, insights)
      this.logger.log(
        `Job ${jobId} finished successfully. Integration: ${integration.id} - ${integration.provider}. Insights: ${insights.length}`,
      )
      jobStatus = JobStatus.SUCCESS
    } catch (e) {
      this.logger.error(
        `Job ${jobId} failed. Integration: ${integration.id} - ${integration.provider}.`,
      )
    }
    await this.jobInfo.update({
      where: { id: jobId },
      data: { status: { set: jobStatus } },
    })
  }

  private async syncToDb(
    orgId: number,
    jobId: number,
    insightsFromCloud: Array<RecommenderInsightCreateInterface>,
  ) {
    const insightFromDB = await this.prisma.recommenderInsight.findMany({
      where: {
        jobInfoId: jobId,
        jobInfo: {
          integration: { orgId },
        },
        isDeleted: false,
      },
    })

    const insightFromDBIds = insightFromDB.map(
      (insight) => insight.recommenderInsightCloudId,
    )
    const insightFromCloudIds = insightsFromCloud.map(
      (insight) => insight.recommenderInsightCloudId,
    )

    const insightsWasDeleted = insightFromDB.filter(
      (insight) =>
        !insightFromCloudIds.includes(insight.recommenderInsightCloudId),
    )

    const insightsWasCreated = insightsFromCloud.filter(
      (insight) =>
        !insightFromDBIds.includes(insight.recommenderInsightCloudId),
    )

    const insightsWasUpdated = insightFromDB
      .filter((insight) =>
        insightFromCloudIds.includes(insight.recommenderInsightCloudId),
      )
      .map((insight) => {
        const insightFromCloud = insightsFromCloud.find(
          (insightCloud) =>
            insightCloud.recommenderInsightCloudId ===
            insight.recommenderInsightCloudId,
        )
        return {
          ...insightFromCloud,
          id: insight.id,
        }
      })

    const insightsWasDeletedIds = insightsWasDeleted.map(
      (insight) => insight.id,
    )

    const deleted = await this.prisma.recommenderInsight.updateMany({
      where: {
        id: {
          in: insightsWasDeletedIds,
        },
      },
      data: {
        isDeleted: true,
      },
    })
    this.logger.debug(`🌑 Insights was deleted: ${deleted.count}`)

    for (const insight of insightsWasUpdated) {
      await this.prisma.recommenderInsight.update({
        where: {
          id: insight.id,
        },
        data: {
          ...insight,
        },
      })
    }
    this.logger.debug(`🌗 Insights was updated: ${insightsWasUpdated.length}`)

    try {
      for (const insight of insightsWasCreated) {
        await this.prisma.recommenderInsight.create({
          data: insight,
        })
      }
    } catch (e) {
      this.logger.error(e.message, e.stack)
    }
    this.logger.debug(`🌕 Insights was created: ${insightsWasCreated.length}`)

    return
  }
}
