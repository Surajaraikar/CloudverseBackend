import { ResourceCategoryEnum } from '@common/enums/resource-category.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { DataMappingInterface } from '@common/interfaces/data-mapping.interface'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

import { TaggingOutputInterface } from '@common/interfaces/tagging-output.interface'
import TagTransform from '@common/transforms/tag.transform'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

import { TagType } from '@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { JobInfoService } from '../job-info/job-info.service'
import { TagService } from '../tag/tag.service'
import { DataMappingRouting } from './factories/data-mapping-routing.factory'

@Injectable()
export class DataMappingService {
  constructor(
    private jobInfoService: JobInfoService,
    private dataMappingRouting: DataMappingRouting,
    private readonly tagService: TagService,
  ) {}

  private logger = new Logger(DataMappingService.name)

  async create(
    integration: Integration,
    resourceType: ResourceTypeEnum,
    resourceData: ResourceDataInterface[],
  ): Promise<void> {
    const { id: integrationId } = integration
    const jobInfos = await this.jobInfoService.findAll({
      where: {
        isDeleted: { equals: false },
        integrationId: { equals: integrationId },
        resourceType: {
          is: {
            category: {
              is: { name: { equals: ResourceCategoryEnum.DATA_MAPPING } },
            },
          },
        },
      },
    })

    // TODO: the case can be missed tagging "cloud-aws-id" in AWS
    // [vm=>in_progress , ebs, snapshot => check in_progress => ignore => missing tagging "cloud-aws-id"]
    for (const job of jobInfos) {
      if (
        job.status != JobStatus.IN_PROGRESS ||
        resourceType === ResourceTypeEnum.CONTAINER_K8S_CLUSTER
      ) {
        const {
          id: jobId,
          resourceType: { name },
        } = job
        const service = this.dataMappingRouting.getCloudService(name)
        if (service)
          this.resolveJob(
            jobId,
            integration,
            service,
            resourceData,
            resourceType,
          ).catch((err) => {
            this.logger.error(err)
          })
      }
    }
  }

  private async resolveJob(
    jobId: number,
    integration: Integration,
    service: DataMappingInterface,
    resourceData: ResourceDataInterface[],
    resourceType: ResourceTypeEnum,
  ): Promise<void> {
    await this.jobInfoService.update({
      where: { id: jobId },
      data: { status: { set: JobStatus.IN_PROGRESS } },
    })
    let jobStatus = JobStatus.SUCCESS
    try {
      const batchPayload = await service.autoTagCloudverseCloudId(
        integration,
        resourceType,
        resourceData,
      )

      if (batchPayload) {
        this.logger.log(
          `Job ${jobId} success. Integration: ${resourceType} - ${integration.id} - ${integration.provider}. Data mapping count: ${batchPayload.count}/${resourceData.length}`,
        )
        // save tag in database
        const { orgId } = integration
        if (batchPayload.tags.length > 0) {
          this.syncTagsToDb(
            orgId,
            TagType.AUTO_DISCOVERY,
            batchPayload.tags,
          ).catch((err) => this.logger.error(err))
        }
      } else {
        jobStatus = JobStatus.NOT_AVAILABLE
        this.logger.warn(
          `Job ${jobId} not available. Integration: ${resourceType} - ${integration.id} - ${integration.provider}.`,
        )
      }
    } catch (e) {
      jobStatus = JobStatus.ERROR
      this.logger.error(`Job ${jobId} failed!`, e)
    }

    await this.jobInfoService.update({
      where: { id: jobId },
      data: { status: { set: jobStatus } },
    })
  }

  async syncTagsToDb(
    orgId: number,
    tagType: TagType,
    tags: TaggingOutputInterface[],
  ): Promise<void> {
    try {
      const tagData = TagTransform(orgId, tagType, tags)

      await this.tagService.createMany(tagData)
    } catch (e) {
      this.logger.error('Sync tags to database failed ', e)
    }
  }
}
