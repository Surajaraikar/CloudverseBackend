import { AzureFirewall } from '@azure/arm-network'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeFirewallTransform(
  firewall: AzureFirewall,
): ResourceDataInterface {
  const { id, name, location, provisioningState } = firewall
  return {
    cloudId: id,
    name,
    variant: firewall,
    regionId: location,
    resourceState:
      (provisioningState &&
        ResourceStateMapper.FIREWALL.AZURE[
          provisioningState.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
  }
}
