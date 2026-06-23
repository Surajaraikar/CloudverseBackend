import { Injectable } from '@nestjs/common'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { AwsBaseMetricsService } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { Integration } from '@prisma/client'

@Injectable()
export class AwsDiskUsedPercentMetricsService extends AwsBaseMetricsService {
  constructor(
    redisService: RedisCacheService,
    securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.DISK_USED_PERCENT,
      AWS_NAMESPACE.CWAgent,
      redisService,
      securityService,
    )
  }

  async getCloudId(metricInput, integration?: Integration) {
    const dimensions = metricInput.Dimensions
    const instanceId = dimensions.find((i) => i.Name === 'InstanceId')?.Value
    if (instanceId) {
      const resource = await this.prisma.resourceData.findFirst({
        where: {
          cloudId: instanceId,
          jobInfo: {
            integrationId: integration.id,
          },
          isDeleted: false,
        },
      })
      if (resource) {
        const variant: any = resource.variant
        const rootDeviceName = variant.RootDeviceName
        const volumeId = variant?.BlockDeviceMappings?.find(
          (item) => item.DeviceName == rootDeviceName,
        )?.Ebs?.VolumeId

        if (volumeId) {
          return volumeId
        }
      }
    }

    return dimensions[0]?.Value
  }

  getDimensionsListMetricsCommand() {
    return [{ Name: 'path', Value: '/' }]
  }
}
