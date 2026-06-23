import moment from 'moment'
import { Injectable, Logger } from '@nestjs/common'
import { Integration, JobInfo, ResourceType } from '@prisma/client'

import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { JobInfoService } from '@modules/job-info/job-info.service'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { DISCOVERY_JOB_TIMEOUT_MINUTES } from '@common/constants/job-timeout.constant'

import { PrismaService } from '../prisma/prisma.service'
import { ISyncFactory } from './sync-factory.interface'

@Injectable()
export class JobSyncBase {
  protected logger = new Logger(this.constructor.name)

  constructor(
    protected readonly prisma: PrismaService,
    protected readonly jobInfoService: JobInfoService,
    protected readonly factory: ISyncFactory,
    protected categories?: ResourceCategoryEnum[],
    protected resourceTypes?: ResourceTypeEnum[],
  ) {}

  async syncByIntegrationId(
    orgId: number,
    integrationId: number,
    options?: any,
    resourceTypeName?: ResourceTypeEnum,
  ) {
    const integration = await this.prisma.integration.findFirst({
      where: {
        id: integrationId,
        orgId,
        ...VALID_INTEGRATION_WHERE,
      },
    })
    await this.syncAll(integration, options, resourceTypeName)
    return {
      message: 'Job submitted.',
    }
  }

  async syncAll(
    integration: Integration,
    options?: SyncOptionBaseType<any>,
    resourceTypeName?: ResourceTypeEnum,
  ): Promise<Promise<any>[]> {
    this.logger.log({
      describe: 'JobSyncBase-syncAll',
      integrationId: integration.id,
      resourceTypeName,
      options,
      resourceTypes: this.resourceTypes,
      categories: this.categories,
    })

    const jobInfos = await this.getJobs(integration, resourceTypeName)
    this.logger.log(`jobInfos: ${jobInfos.map((j) => j?.id).join(', ')}`)

    const promises: Promise<any>[] = []

    for (const job of jobInfos) {
      if (this.isJobTimeout(job)) {
        this.logger.log(`Marking job ${job.id} as ERROR due to timeout`)
        await this.markJobStatus(job.id, JobStatus.ERROR)
      }

      if (this.isJobAllowExecute(job)) {
        const service = this.factory.getCloudService(
          job.resourceType.name,
          integration.provider,
        )

        if (!service) {
          this.logger.warn(
            `No service found for ${job.resourceType.name} with provider ${integration.provider}`,
          )
          continue
        }

        promises.push(
          this.resolveJob(
            job.id,
            integration,
            service,
            job.resourceType.name,
            options,
          ).catch((err) =>
            this.logger.error(
              `Job ${job.id} failed: ${err.message}`,
              err.stack || err,
            ),
          ),
        )
      }
    }

    return promises
  }

  private buildQuery(resourceTypeName?: ResourceTypeEnum) {
    const query = {
      AND: [],
    }
    this.logger.log(`categories :>> ${JSON.stringify(this.categories)}`)

    // Always include categories if specified
    if (this.categories) {
      query.AND.push({
        resourceType: {
          is: {
            category: {
              is: {
                name: {
                  in: this.categories,
                },
              },
            },
          },
        },
      })
    }

    // Collect all resource types to include
    const allResourceTypes = [...(this.resourceTypes || [])]
    if (resourceTypeName && !allResourceTypes.includes(resourceTypeName)) {
      allResourceTypes.push(resourceTypeName)
    }

    this.logger.log(`resourceTypes :>> ${JSON.stringify(allResourceTypes)}`)
    if (allResourceTypes.length > 0) {
      query.AND.push({
        resourceType: {
          is: {
            name: {
              in: allResourceTypes,
            },
          },
        },
      })
    }

    return query
  }

  private async getJobs(
    integration: Integration,
    resourceTypeName?: ResourceTypeEnum,
  ): Promise<(JobInfo & { resourceType: ResourceType })[]> {
    const query = this.buildQuery(resourceTypeName)
    return this.jobInfoService.findAll({
      where: {
        isDeleted: { equals: false },
        integrationId: { equals: integration.id },
        ...query,
      },
    })
  }

  private isJobTimeout(job: JobInfo): boolean {
    const lastUpdatedAtJobFromNowInMinutes =
      moment.utc().diff(job.updatedAt) / (60 * 1000)
    return (
      job.status === JobStatus.IN_PROGRESS &&
      lastUpdatedAtJobFromNowInMinutes >= DISCOVERY_JOB_TIMEOUT_MINUTES
    )
  }

  private isJobAllowExecute(job): boolean {
    const lastUpdatedAtJobFromNowInMinutes =
      moment.utc().diff(job.updatedAt) / 60000
    return (
      job.status != JobStatus.IN_PROGRESS ||
      lastUpdatedAtJobFromNowInMinutes >= DISCOVERY_JOB_TIMEOUT_MINUTES
    )
  }

  private async markJobStatus(id: number, status: JobStatus): Promise<JobInfo> {
    return await this.prisma.jobInfo.update({
      where: { id },
      data: { status },
    })
  }

  protected async resolveJob(
    id: number,
    integration: Integration,
    service: CloudResourceInterface,
    resourceTypeName: string,
    options?: SyncOptionBaseType<any>,
  ): Promise<any> {
    try {
      if (!service.fetchAll) return null

      await this.markJobStatus(id, JobStatus.IN_PROGRESS)
      const syncResults: any[] = []

      // Prepare options required before fetching
      const prefetchOptions = await this.preFetch(
        id,
        integration,
        service,
        options,
      )
      const generator = this.generateLoop(options)

      for (
        let chunkValue = generator.next().value;
        chunkValue;
        chunkValue = generator.next().value
      ) {
        try {
          this.logger.log(
            `Integration ${
              integration.id
            } - Job ${id} - Chunk: ${JSON.stringify(chunkValue)}`,
          )

          const cloudResponses = await service.fetchAll(id, integration, {
            ...prefetchOptions,
            ...options,
            ...chunkValue,
          })

          const result = await this.syncToDb(
            integration.orgId,
            id,
            integration,
            cloudResponses,
            resourceTypeName,
            options,
          )

          syncResults.push(result)
        } catch (chunkError) {
          this.logger.warn(
            `Chunk sync failed for Integration ${integration.id}-${integration.name}, job ${id}-${resourceTypeName}: ${chunkError.message}`,
          )
        }
      }

      await this.markJobStatus(id, JobStatus.SUCCESS)
      this.logger.log(
        `Completed sync: Integration ${integration.id}-${integration.name}, Job ${id}-${resourceTypeName}`,
      )

      return syncResults
    } catch (error) {
      this.logger.error(
        `Job failed: Integration ${integration.id}-${integration.name}, Job ${id}-${resourceTypeName}`,
        error,
      )
      await this.markJobStatus(id, JobStatus.ERROR)
      return null
    }
  }

  async preFetch(
    jobId: number,
    integration: Integration,
    service: CloudResourceInterface,
    options?: SyncOptionBaseType<any>,
  ): Promise<any> {
    /**
     * Override this function
     * Return neccesary parameters before fetch
     */
    return {}
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    integration: Integration,
    cloudResources: any[],
    resourceTypeName: string,
    ...args: any[]
  ): Promise<any> {
    /**
     * Override this function
     */
    this.logger.warn('Sync to db not implemented')
  }

  protected *generateLoop(options: SyncOptionBaseType<any>): any {
    /**
     * Override this function. If not, the loop will execute once
     */
    yield true
  }
}
