import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'

import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AwsCeZoneTransform from '@common/transforms/aws/ce-zone.transform'
import GcpCeZonesTransform from '@common/transforms/gcp/ce-zone.transform'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { RedisCacheUtils } from '@utils'

import { AwsCeZoneService } from './aws/aws.service'
import { GcpCeZonesService } from './gcp/gcp.service'
import { DURATION } from '@common/constants/time.constant'

@Injectable()
export class ZonesService {
  private logger = new Logger(ZonesService.name)

  constructor(
    private readonly awsCeZoneService: AwsCeZoneService,
    private readonly gcpCeZonesService: GcpCeZonesService,
    private readonly redis: RedisCacheService,
  ) {}

  async fetchAll(
    jobId: number,
    integration: Integration,
  ): Promise<ResourceDataInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsZones = await this.awsCeZoneService.fetchAll(integration)
        return AwsCeZoneTransform(jobId, awsZones)
      }
      case CloudProvider.GCP: {
        const gcpZones = await this.gcpCeZonesService.fetchAll(integration)
        return GcpCeZonesTransform(jobId, gcpZones)
      }
      default: {
        this.logger.warn(`Job ${jobId} not implement in ${provider}`)
        return []
      }
    }
  }

  async fetchAllFromCache(
    integration: Partial<Integration>,
  ): Promise<string[]> {
    const { provider } = integration
    // TODO: implement cache
    switch (provider) {
      case CloudProvider.AWS: {
        return []
      }
      case CloudProvider.GCP: {
        // Get from cache
        const cacheKey = RedisCacheUtils.buildKey(
          ZonesService.name,
          this.fetchAllFromCache.name,
          provider,
        )
        try {
          const cache = await this.redis.get(cacheKey)
          if (cache) {
            return cache
          }
        } catch (e) {
          this.logger.error(e.message, e.stack)
        }

        const zones = await this.gcpCeZonesService.fetchAll(
          integration as Integration,
        )
        const zoneNames = zones.map((zone) => zone.name)

        // save to cache memory
        this.redis
          .set(cacheKey, zoneNames, { ttl: DURATION._1_DAY_S })
          .catch((e) => {
            this.logger.error(e.message, e.stack)
          })
        return zoneNames
      }
      default: {
        this.logger.warn(`Not implement in ${provider}`)
        return []
      }
    }
  }
}
