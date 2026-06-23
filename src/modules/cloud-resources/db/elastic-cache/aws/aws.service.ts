import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  CacheCluster,
  ElastiCacheClient,
  DescribeCacheClustersCommand,
  Tag,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-elasticache'
import { ArrayUtils } from '@utils'
import { AwsRegions } from '@common/constants/region.constant'
import { GetElastiCachesDto } from './dto/get-elastic-caches.dto'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsElastiCacheService
  implements CloudApiMethodsInterface<CacheCluster>
{
  private logger = new Logger(AwsElastiCacheService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<CacheCluster>> {
    const { id, orgId, credentials, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let elastiCaches = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const caches = await this.getAwsCachesByRegion(
            credentials as CipherData,
            region,
          )

          caches.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          elastiCaches = [...elastiCaches, ...caches]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Elastic Cache => ${elastiCaches.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ELASTIC_CACHE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elastic Cache orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: elastiCaches,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCachesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<CacheCluster[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new ElastiCacheClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getElastiCacheClusters(client, [])
  }

  private async getElastiCacheClusters(
    client: ElastiCacheClient,
    results: CacheCluster[],
    marker?: string,
  ): Promise<CacheCluster[]> {
    const dto = new GetElastiCachesDto(marker)
    const command = new DescribeCacheClustersCommand(dto.toAwsParams())
    try {
      const { CacheClusters, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(CacheClusters)) {
        for (const CacheCluster of CacheClusters) {
          const customCacheCluster = CacheCluster as unknown as any
          let tags
          try {
            tags = await this.getAwsTagElastiCacheByResourceId(
              client,
              customCacheCluster.ARN,
            )
          } catch (error) {
            this.logger.warn(`Get tag for aws elastic cache faild: `, error)
          }
          customCacheCluster.Tags = tags || []
          results = [...results, customCacheCluster]
        }
      }

      if (Marker) {
        return await this.getElastiCacheClusters(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagElastiCacheByResourceId(
    client: ElastiCacheClient,
    resourceName: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForResourceCommand({
      ResourceName: resourceName,
    })
    try {
      const { TagList } = await client.send(command)

      if (TagList) {
        return TagList
      }
    } catch (e) {
      this.logger.warn(
        `Get tag for aws elastic cache id ${resourceName} => faild: `,
        e,
      )
    }
    return []
  }
}
