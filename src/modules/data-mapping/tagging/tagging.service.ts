import { Integration, IntegrationStatus } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { BatchPayload } from '@common/interfaces/batch-payload.interface'
import { DataMappingInterface } from '@common/interfaces/data-mapping.interface'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import TaggingDataTransform from '../../../common/transforms/aws/tagging-data.transform'
import { PrismaService } from '../../prisma/prisma.service'
import { AwsTaggingService } from './aws/aws.service'
import { TagDto } from './aws/dto/tag.dto'
import { CloudAuthService } from '../../cloud-auth/cloud-auth.service'
import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'

@Injectable()
export class TaggingService implements DataMappingInterface {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudAuthService: CloudAuthService,
    private readonly awsTaggingService: AwsTaggingService,
  ) {}
  private logger = new Logger(TaggingService.name)

  async autoTagCloudverseCloudId(
    integration: Integration,
    resourceType: ResourceTypeEnum,
    resourceData: ResourceDataInterface[],
  ): Promise<BatchPayload> {
    const { provider } = integration
    let tags = []
    switch (provider) {
      case CloudProvider.AWS: {
        const taggingData = TaggingDataTransform(
          resourceType,
          resourceData.map((i) => i.variant),
        )
        tags = await this.awsTaggingService.createTagsWithSingleResource(
          integration,
          taggingData,
          resourceType,
        )
        break
      }

      default:
        break
    }
    this.logger.log(
      `Create tag ${resourceType} in resource success: ${tags.length}`,
    )
    return {
      count: tags.length,
      tags,
    }
  }

  // ! Deprecated, consider to remove (not see any usage)
  async create(
    integration: Integration,
    resourceType: ResourceTypeEnum,
    resourceData: ResourceDataInterface[],
    tags: TagDto[],
  ): Promise<BatchPayload> {
    const { provider } = integration

    let count = 0
    switch (provider) {
      case CloudProvider.AWS: {
        const taggingData = TaggingDataTransform(
          resourceType,
          resourceData.map((i) => i.variant),
        )
        count = await this.awsTaggingService.createTagsWithMultipleResources(
          integration,
          taggingData,
          tags,
        )
        break
      }
      default:
        break
    }
    this.logger.log(`Create tag in resource success: ${count}`)
    return {
      count: count,
      tags: tags,
    }
  }

  async scheduleUpdateTagStatus(): Promise<void> {
    try {
      // Add tag cloudverse for aws to aggregate cost by tag
      const integrations = await this.prisma.integration.findMany({
        where: {
          ...VALID_INTEGRATION_WHERE,
          status: {
            not: {
              equals: IntegrationStatus.INACTIVE,
            },
          },
          provider: {
            equals: CloudProvider.AWS,
          },
          orgId: {
            not: {
              equals: Number.parseInt(process.env.DEMO_ORG_ID) || undefined,
            },
          },
        },
      })

      for (const i of integrations) {
        const { provider, orgId, userId, id, name } = i
        this.logger.log(
          `Update tag status with integration ID: ${id} - name: ${name}`,
        )
        try {
          const integration = await this.cloudAuthService.checkAccess(
            orgId,
            userId,
            id,
          )
          switch (provider) {
            case CloudProvider.AWS:
              await this.awsTaggingService.updateCostAllocationTagsStatus(
                integration,
                CloudverseTagKeyEnum.AWS,
              )
              this.logger.log(`Tag status update successful!`)
              break

            default:
              break
          }
        } catch (e) {
          this.logger.error(
            `Schedule Update Tag Status: integrationId: ${id} - name: ${name} ${e?.message}`,
          )
        }
      }
    } catch (e) {
      this.logger.error(e)
    }
  }
}
