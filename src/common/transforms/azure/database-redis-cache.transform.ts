import { RedisResource } from '@azure/arm-rediscache'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureDBRedisCacheTransform(
  redis: RedisResource,
): ResourceDataInterface {
  const { id, name, location, provisioningState } = redis

  return {
    cloudId: id as string,
    variant: redis,
    name: name,
    regionId: location?.replace(/\s/g, '')?.toLocaleLowerCase(),
    resourceState:
      ResourceStateMapper.REDIS_CACHE.AZURE[
        provisioningState?.toLocaleUpperCase()
      ],
  }
}
