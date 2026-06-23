import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureNetworkPrivateDNSZoneTransform(
  privateDNSZone: any,
): ResourceDataInterface {
  const location = privateDNSZone?.location
  const provisioningState = privateDNSZone?.properties?.provisioningState
  return {
    cloudId: privateDNSZone?.id,
    name: privateDNSZone?.name,
    variant: privateDNSZone,
    regionId: location === 'global' ? undefined : location,
    resourceState:
      (provisioningState &&
        ResourceStateMapper.DNS.AZURE[provisioningState.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
  }
}
