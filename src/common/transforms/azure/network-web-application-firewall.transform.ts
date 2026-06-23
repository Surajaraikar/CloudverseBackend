import { WebApplicationFirewallPolicy } from '@azure/arm-network'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureNetworkWafPoliciesTransform(
  wafPolicy: WebApplicationFirewallPolicy,
): ResourceDataInterface {
  const { id, name, location, provisioningState } = wafPolicy
  return {
    cloudId: id,
    name,
    variant: wafPolicy,
    regionId: location === 'Global' ? undefined : location,
    resourceState:
      (provisioningState &&
        ResourceStateMapper.WEB_APPLICATON_FIREWALL.AZURE[
          provisioningState.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
  }
}
