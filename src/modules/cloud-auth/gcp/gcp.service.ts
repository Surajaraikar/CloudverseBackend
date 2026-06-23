import { InstancesClient } from '@google-cloud/compute'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import { GcpCredentialsInterface } from '@common/interfaces/gcp-credentials.interface'
import { BigQuery } from '@google-cloud/bigquery'
import GcpUtils from '../../../utils/gcp.utils'
import { google as googleapis } from 'googleapis'
import { GCP_API_SCOPES } from '@common/enums/gcp-api-scopes.enum'
import { MetricServiceClient } from '@google-cloud/monitoring'
import moment from 'moment'
import { google } from '@google-cloud/monitoring/build/protos/protos'
import Aligner = google.monitoring.v3.Aggregation.Aligner
import { CipherData } from '../../../common/types/cipher-credentials'
import { SecurityService } from '../../security/security.service'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { CloudBillingClient, protos } from '@google-cloud/billing'
import { GcpCredentialBody } from '../../../common/interfaces/gcp/credentials.interface'
import { GcpBillingAccountInterface } from '../../../common/interfaces/gcp/billingAccount.interface'
import { Resource } from 'gcp-resource-manager-v2'
import { RedisCacheService } from '../../redis-cache/redis-cache.service'
import { PrismaService } from '../../prisma/prisma.service'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ErrorMessage } from '../../../common/constants/error-message.constant'
import { HttpUtils } from '../../../utils'
import { DURATION, DATE_FORMAT } from '@common/constants/time.constant'
import { GCP_HISTORICAL_DAY_SYNC } from '@common/constants/gcp-historical.constant'

const recommender = googleapis.recommender('v1')
const GCP_TIME_ZONE = 'America/Los_Angeles'

@Injectable()
export class CloudAuthGcpService {
  constructor(
    private readonly securityService: SecurityService,
    private readonly redisCacheService: RedisCacheService,
    private readonly prismaService: PrismaService,
  ) {}
  private readonly logger = new Logger(CloudAuthGcpService.name)

  /**
   *
   * @param integration
   * @private
   */
  async checkGCPAccessStatus(
    integration: Integration,
    jobType?: string,
  ): Promise<boolean> {
    const { variant, credentials } = integration // Credentials in this integration is a CipherData
    const { projectId } = variant as unknown as GcpConfigsInterface
    switch (jobType) {
      case ScheduleJobType.DISCOVERY: {
        await this.checkGCPCeAccess(projectId, credentials as CipherData)
        break
      }
      case ScheduleJobType.PULL_COST: {
        await this.checkGcpBillingAccess(integration)
        break
      }
      case ScheduleJobType.RECOMMENDATION: {
        await this.checkRecommendationAccess(integration)
        break
      }
      case ScheduleJobType.RESOURCE_METRICS: {
        await this.checkCloudMonitorAccess(integration)
        break
      }
      default: {
        await this.checkGCPCeAccess(projectId, credentials as CipherData)
        await this.checkGcpBillingAccess(integration)
        await this.checkRecommendationAccess(integration)
        await this.checkCloudMonitorAccess(integration)
        await this.exportGcpInventory(integration)
        break
      }
    }

    return true
  }

  /**
   *
   * @param projectId
   * @param credentials
   * @private
   */
  private async checkGCPCeAccess(
    projectId: string,
    credentials: CipherData,
  ): Promise<boolean> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const DEFAULT_ZONE = 'us-west4-b'
      const computeClient = new InstancesClient({
        credentials: decryptedCredentials,
      })
      await computeClient.list({
        project: projectId,
        zone: DEFAULT_ZONE,
      })
    } catch (e) {
      this.logger.error(
        `Failed to get GCP compute engine access for project: ${projectId}, error: ${e}`,
      )
    }
    return true
  }

  async checkGcpBillingAccess(integration: Integration): Promise<boolean> {
    try {
      const { cloudIdentity: projectId } = integration
      const variant = integration.variant as unknown as GcpConfigsInterface
      const decryptedCredentials = (await this.securityService.decrypt(
        integration.credentials as CipherData,
      )) as GcpCredentialsInterface
      const table = GcpUtils.buildGcpTable(variant)
      const bigQueryClient = new BigQuery({
        credentials: decryptedCredentials,
        projectId: variant.billingProjectId || projectId,
      })
      const sql =
        `SELECT cost ` +
        `FROM \`${table}\` ` +
        `WHERE project.id='${projectId}' LIMIT 1;`
      await bigQueryClient.query(sql)
      return true
    } catch (e) {
      this.logger.warn(
        `Failed to get GCP billing access for project: ${integration.cloudIdentity}, error: ${e}`,
      )
      return false
    }
  }

  async checkRecommendationAccess(integration: Integration): Promise<any> {
    const { cloudIdentity: project, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    try {
      const auth = new googleapis.auth.GoogleAuth({
        scopes: [GCP_API_SCOPES.CLOUD_PLATFORM],
        credentials: decryptedCredentials as any,
      })
      const authClient = await auth.getClient()

      const parent = `projects/${project}/locations/global/recommenders/google.compute.image.IdleResourceRecommender`
      await recommender.projects.locations.recommenders.recommendations.list({
        parent,
        auth: authClient,
        pageSize: 1,
      })
      return true
    } catch (e) {
      this.logger.warn(
        `Failed to get GCP recommendation access for project: ${project}, error: ${e}`,
      )
      return false
    }
  }

  async exportGcpInventory(integration: Integration): Promise<boolean> {
    const { id, orgId } = integration
    await HttpUtils.postJson(
      `${process.env.DISCOVERY_API_URI}/api/discovery/export-inventory`,
      { tenant_id: orgId, account_id: id },
      {},
    )
      .then(() => {
        this.logger.log(`Triggered exporting data on account id: ${id}`)
        return true
      })
      .catch((err) => {
        this.logger.error(
          `Error when trigger exporting data: ${JSON.stringify(err)}`,
        )
      })
    return false
  }

  async checkCloudMonitorAccess(integration: Integration): Promise<any> {
    try {
      const { cloudIdentity: project, credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const client = new MetricServiceClient({
        credentials: decryptedCredentials as any,
      })

      await client.listTimeSeries({
        interval: {
          startTime: {
            seconds: moment().startOf('hour').toDate().getTime() / 1000,
            nanos: 1,
          },
          endTime: {
            seconds: moment().startOf('hour').toDate().getTime() / 1000,
            nanos: 1,
          },
        },
        aggregation: {
          alignmentPeriod: {
            seconds: '3600s',
          },
          perSeriesAligner: Aligner.ALIGN_MEAN,
        },
        filter: `metric.type = "compute.googleapis.com/instance/cpu/utilization"`,
        name: `projects/${project}`,
      })
      return true
    } catch (e) {
      this.logger.error(
        `Failed to get GCP cloud monitor access for project: ${integration.cloudIdentity}, error: ${e}`,
      )
    }
    return false
  }

  async getProjectsByBillingAccount(
    credentials: GcpCredentialBody,
    billingAccountId: string,
  ): Promise<protos.google.cloud.billing.v1.IProjectBillingInfo[]> {
    const billingClient = new CloudBillingClient({
      credentials,
    })
    const res: protos.google.cloud.billing.v1.IProjectBillingInfo[] = []
    let nextToken = null
    try {
      do {
        const [projects, request, response] =
          await billingClient.listProjectBillingInfo({
            name: `billingAccounts/${billingAccountId}`,
            pageToken: nextToken,
          })
        nextToken = response?.nextPageToken
        res.push(...projects)
      } while (nextToken)
    } catch (e) {
      this.logger.error(
        `Fail to get project by billing account: ${billingAccountId}, err: ${e}`,
      )
      throw new InternalServerErrorException(e)
    }
    this.logger.log(
      `Billing Account GCP: ${billingAccountId} fetched ${res.length} projects`,
    )
    return res
  }

  async getSubAccountByBillingAccount(
    credentials: GcpCredentialBody,
    billingAccountId: string,
  ): Promise<protos.google.cloud.billing.v1.IBillingAccount[]> {
    const billingClient = new CloudBillingClient({
      credentials,
    })
    const res: protos.google.cloud.billing.v1.IBillingAccount[] = []
    let nextToken = null
    try {
      do {
        const [billingAccounts, request, response] =
          await billingClient.listBillingAccounts({
            filter: `masterBillingAccount=billingAccounts/${billingAccountId}`,
            pageToken: nextToken,
          })
        nextToken = response?.nextPageToken
        res.push(...billingAccounts)
      } while (nextToken)
    } catch (e) {
      this.logger.error(
        `Fail to get sub-account by billing account: ${billingAccountId}, err: ${e}`,
      )
    }
    this.logger.log(
      `Billing Account GCP: ${billingAccountId} fetched ${res.length} sub-accounts`,
    )
    return res
  }

  async getBillingAccountHierarchy(
    orgId: number,
    credentials: GcpCredentialBody,
    billingAccountId: string,
    datasetName?: string,
    billingProjectId?: string,
  ): Promise<GcpBillingAccountInterface> {
    let errorMessage
    const projectHierarchyCacheKey = this.buildProjectHierarchyCacheKey(
      orgId,
      credentials.client_email,
      billingAccountId,
    )
    let createdProject = {}
    let projectCost = {}
    let projectInfo = {}
    let projects = []
    try {
      projects = await this.getProjectsByBillingAccount(
        credentials,
        billingAccountId,
      )
    } catch (e) {
      this.logger.error(
        `Failed to get projects from account ${billingAccountId}, error: ${JSON.stringify(
          e,
        )}`,
      )
      errorMessage = ErrorMessage.FAIL_TO_GET_GCP_PROJECTS_LIST
    }

    if (datasetName && billingProjectId) {
      try {
        const [createdProjectJob, projectCostJob, projectInfoJob] =
          await Promise.allSettled([
            this.getCreatedProject(orgId),
            this.getProjectCost(
              orgId,
              credentials,
              billingAccountId,
              datasetName,
              billingProjectId,
            ),
            this.getProjectInfo(
              credentials,
              billingAccountId,
              billingProjectId,
              datasetName,
              projects,
            ),
          ])
        createdProject =
          createdProjectJob.status === 'fulfilled'
            ? createdProjectJob.value
            : {}
        projectCost =
          projectCostJob.status === 'fulfilled' ? projectCostJob.value : {}
        projectInfo =
          projectInfoJob.status === 'fulfilled' ? projectInfoJob.value : {}
      } catch (e) {
        this.logger.error(
          `Failed to get cost from account ${billingAccountId}, error: ${JSON.stringify(
            e,
          )}`,
        )
        errorMessage = ErrorMessage.FAIL_TO_GET_GCP_PROJECTS_LIST
      }
    }

    try {
      const cachedHierachy = await this.redisCacheService.get(
        projectHierarchyCacheKey,
      )
      if (cachedHierachy) {
        this.mapCreatedProject(
          createdProject,
          projectCost,
          projectInfo,
          cachedHierachy,
        )
        return cachedHierachy
      }
    } catch (e) {
      this.logger.warn(
        `Failed to get cached hierachy of ${projectHierarchyCacheKey}, err ${e}`,
      )
    }

    let subAccounts: GcpBillingAccountInterface[] = []
    let billingAccountName = ''
    const subAccountsFromBilling = await this.getSubAccountByBillingAccount(
      credentials,
      billingAccountId,
    )
    try {
      const billingClient = new CloudBillingClient({
        credentials,
      })
      const [accountInfo] = await billingClient.getBillingAccount({
        name: `billingAccounts/${billingAccountId}`,
      })
      billingAccountName = accountInfo.displayName
      subAccounts = await Promise.all(
        // Fetch projects for each sub account fetched from master billing account
        subAccountsFromBilling.map(async (item) => {
          let billingAccountId = ''
          let billingAccountName = ''
          let projects = []
          try {
            const accountId = item.name?.split('/')[1]
            billingAccountId = accountId
            billingAccountName = item.displayName
            projects = await this.getProjectsByBillingAccount(
              credentials,
              accountId,
            )
          } catch (e) {
            this.logger.error(
              `Failed to get info of sub-account ${JSON.stringify(
                item,
              )}, error: ${e}`,
            )
          }
          return {
            billingAccountId,
            billingAccountName,
            projects,
          }
        }),
      )
    } catch (e) {
      this.logger.error(
        `Failed to get sub-account from account ${billingAccountId}, error: ${JSON.stringify(
          e,
        )}`,
      )
      errorMessage = ErrorMessage.FAIL_TO_GET_GCP_PROJECTS_LIST
    }

    const hierachy = {
      billingAccountId,
      billingAccountName,
      subAccounts,
      projects,
    }
    // This is temporary fix to get all projects inside sub-accounts
    const tempFlattenedSubProject = this.colectAllProjectsInSubAccount(hierachy)
    hierachy.projects = tempFlattenedSubProject
    if (!errorMessage) {
      try {
        await this.redisCacheService.set(projectHierarchyCacheKey, hierachy, {
          ttl: DURATION._15_MIN_S,
        })
      } catch (e) {
        this.logger.warn(
          `Failed to set cached hierachy of ${projectHierarchyCacheKey}, err ${e}`,
        )
      }
    }
    this.mapCreatedProject(createdProject, projectCost, projectInfo, hierachy)

    return {
      ...hierachy,
      errorMessage,
    }
  }

  colectAllProjectsInSubAccount(hierachy: GcpBillingAccountInterface) {
    if (hierachy.subAccounts) {
      let childProjects = []
      for (const subAccount of hierachy.subAccounts) {
        childProjects = childProjects.concat(
          this.colectAllProjectsInSubAccount(subAccount),
        )
      }
      return [...hierachy.projects, ...childProjects]
    } else {
      return hierachy.projects || []
    }
  }

  buildProjectHierarchyCacheKey(
    orgId: number,
    clientEmail: string,
    billingAccountId: string,
  ): string {
    return `CLOUD-PROVIDER-DRIVER-ProjectHierarchy-${orgId}-${clientEmail}-${billingAccountId}`
  }

  async getCreatedProject(orgId: number): Promise<{ [key: string]: boolean }> {
    const mapping: { [key: string]: boolean } = {}
    try {
      const createdIntegrations = await this.prismaService.integration.findMany(
        {
          where: {
            orgId,
            isDeleted: false,
            jobInfo: {
              some: {
                isDeleted: false,
              },
            },
            provider: CloudProvider.GCP,
          },
          select: {
            cloudIdentity: true,
          },
        },
      )
      for (const integration of createdIntegrations) {
        if (integration.cloudIdentity) {
          mapping[`${integration.cloudIdentity}`] = true
        }
      }
    } catch (e) {
      this.logger.warn(`Failed to get created integration, err ${e}`)
    }
    return mapping
  }

  async getProjectCost(
    orgId: number,
    credentials: GcpCredentialBody,
    billingAccountId: string,
    datasetName?: string,
    billingProjectId?: string,
  ): Promise<{ [key: string]: any }> {
    const projectCost: { [key: string]: any } = {}
    const projectCostCacheKey = this.buildProjectCostCacheKey(
      orgId,
      billingAccountId,
      datasetName,
      billingProjectId,
    )
    try {
      const projectCostCached = await this.redisCacheService.get(
        projectCostCacheKey,
      )
      if (projectCostCached) {
        return projectCostCached
      }
    } catch (e) {
      this.logger.warn(
        `Failed to get project cost from ${projectCostCacheKey}, err ${e}`,
      )
    }
    const bigQueryClient = new BigQuery({
      credentials,
      projectId: billingProjectId,
    })
    const table = GcpUtils.buildGcpTable({
      projectId: billingProjectId,
      billingAccountId,
      billingProjectId,
      datasetName,
    })
    const sql = `SELECT
    SUM(cost) AS cost,
    currency,
    SUM(SAFE_DIVIDE(cost, currency_conversion_rate)) AS costInUsd,
    SUM(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0)) as discount,
    SUM(SAFE_DIVIDE(IFNULL((SELECT SUM(c.amount) FROM UNNEST(credits) c), 0), currency_conversion_rate)) AS discountInUsd,
    project.id,
    project.name
    FROM
    \`${table}\`
    WHERE
      DATE(usage_start_time, '${GCP_TIME_ZONE}') >= DATE_TRUNC(CURRENT_DATE(), MONTH)
      AND DATE(usage_start_time, '${GCP_TIME_ZONE}') < CURRENT_DATE()
    GROUP BY
    currency,
    project.id,
    project.name`
    try {
      const [res] = await bigQueryClient.query(sql)
      for (const project of res) {
        projectCost[project.id] = project
      }
    } catch (e) {
      this.logger.warn(`Failed to get cost of project, err:  ${e}`)
    }

    try {
      await this.redisCacheService.set(projectCostCacheKey, projectCost, {
        ttl: DURATION._15_MIN_S,
      })
    } catch (e) {
      this.logger.warn(
        `Failed to set cache for ${projectCostCacheKey}, err:  ${e}`,
      )
    }
    return projectCost
  }

  async getProjectsByBigQuery(
    credentials: GcpCredentialBody,
    billingAccountId: string,
    billingProjectId: string,
    datasetName: string,
  ) {
    try {
      const bigQueryClient = new BigQuery({
        credentials,
        projectId: billingProjectId,
      })
      const currentDate = moment().utc().format(DATE_FORMAT.DATE)
      const oneYearAgo = moment()
        .utc()
        .subtract(GCP_HISTORICAL_DAY_SYNC, 'day')
        .format(DATE_FORMAT.DATE)
      const table = GcpUtils.buildGcpTable({
        projectId: billingProjectId,
        billingAccountId,
        billingProjectId,
        datasetName,
      })
      const sql = `
      SELECT
        project.id AS projectId,
        project.name AS displayName
      FROM
        \`${table}\`
      WHERE
        FORMAT_DATE('%Y-%m-%d', DATE(usage_start_time, '${GCP_TIME_ZONE}')) >= '${oneYearAgo}'
        AND FORMAT_DATE('%Y-%m-%d', DATE(usage_start_time, '${GCP_TIME_ZONE}')) <= '${currentDate}'
        AND project.id IS NOT NULL
      GROUP BY
        projectId,
        displayName`
      const res = await bigQueryClient.query(sql)
      return res.flat()
    } catch (e) {
      this.logger.warn(
        `Failed to get project by big query info, err: ${JSON.stringify(e)}`,
      )
    }
  }

  async formatDataToArrayElement(flatBilling) {
    const dataFormatToId = flatBilling.filter(Boolean).map((item) => ({
      id: item.projectId as string,
    }))
    const data = dataFormatToId.map((item) => item.id)
    return data
  }

  async filterArray(arr1: string[], arr2: string[]): Promise<string[]> {
    return arr1.filter((item) => !arr2.includes(item))
  }

  async combineToFilterData(dataGetProjectBigQuery, dataBillingProjectInfo) {
    const dataProjectIdFromBQ = await this.formatDataToArrayElement(
      dataGetProjectBigQuery,
    )
    const dataProjectIdFromBI = await this.formatDataToArrayElement(
      dataBillingProjectInfo,
    )
    const arrayAfterCombine = await this.filterArray(
      dataProjectIdFromBI,
      dataProjectIdFromBQ,
    )
    const combinedToFilter = arrayAfterCombine
      .map((id) => `id:${id}`)
      .join(' OR ')
    return combinedToFilter as string
  }

  async getProjectInfo(
    credentials: GcpCredentialBody,
    billingAccountId: string,
    billingProjectId: string,
    datasetName: string,
    dataBillingProjectInfo: protos.google.cloud.billing.v1.IBillingAccount[],
  ) {
    const projectMapping = {}
    const projectInfoCacheKey = this.buildProjectInfoCacheKey(
      billingAccountId,
      datasetName,
      billingProjectId,
    )
    try {
      const projectCostCached = await this.redisCacheService.get(
        projectInfoCacheKey,
      )
      if (projectCostCached) {
        return projectCostCached
      }
    } catch (e) {
      this.logger.warn(
        `Failed to get project cost from ${projectInfoCacheKey}, err ${e}`,
      )
    }
    try {
      const dataGetProjectBigQuery = await this.getProjectsByBigQuery(
        credentials,
        billingAccountId,
        billingProjectId,
        datasetName,
      )
      const combinedToFilter = await this.combineToFilterData(
        dataGetProjectBigQuery,
        dataBillingProjectInfo,
      )
      if (!combinedToFilter) {
        for await (const project of dataGetProjectBigQuery) {
          projectMapping[project.projectId] = project
        }
      } else {
        const resource = new Resource()
        const [projects] = await resource.getProjects({
          filter: combinedToFilter,
        })
        const combinedProject = projects
          .filter(Boolean)
          .map((item) => ({
            projectId: item.metadata.projectId as string,
            displayName: item.metadata.name as string,
          }))
          .concat(dataGetProjectBigQuery)
          .flat()
        for await (const project of combinedProject) {
          projectMapping[project.projectId] = project
        }
      }
    } catch (e) {
      this.logger.warn(`Failed to get project info, err: ${JSON.stringify(e)}`)
    }

    try {
      await this.redisCacheService.set(projectInfoCacheKey, projectMapping, {
        ttl: DURATION._15_MIN_S,
      })
    } catch (e) {
      this.logger.warn(
        `Failed to set cache for ${projectInfoCacheKey}, err:  ${e}`,
      )
    }

    return projectMapping
  }

  buildProjectCostCacheKey(
    orgId: number,
    billingAccountId: string,
    datasetName?: string,
    billingProjectId?: string,
  ): string {
    return `CLOUD-PROVIDER-DRIVER-ProjectCost-${orgId}-${datasetName}-${billingAccountId}-${billingProjectId}`
  }

  buildProjectInfoCacheKey(
    billingAccountId: string,
    datasetName?: string,
    billingProjectId?: string,
  ): string {
    return `CLOUD-PROVIDER-DRIVER-ProjectInfo-CacheKey-${datasetName}-${billingAccountId}-${billingProjectId}`
  }

  mapCreatedProject(
    createdProject: { [key: string]: boolean } = {},
    projectCost: { [key: string]: any } = {},
    projectInfo: { [key: string]: any } = {},
    hierachy: GcpBillingAccountInterface,
  ) {
    hierachy.projects = hierachy.projects?.map((project) => {
      return {
        ...project,
        isAvailable: !createdProject[project.projectId],
        cost: projectCost[project.projectId]?.costInUsd,
        name: projectInfo[project.projectId]?.displayName || project.projectId,
      }
    })
    if (hierachy.subAccounts) {
      for (const subAccounts of hierachy.subAccounts) {
        this.mapCreatedProject(
          createdProject,
          projectCost,
          projectInfo,
          subAccounts,
        )
      }
    }
  }
}
