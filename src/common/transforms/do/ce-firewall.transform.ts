import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { DoCeFirewallInterface } from '../../interfaces/do'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function DoCeFirewallTransform(
  firewall: DoCeFirewallInterface,
): ResourceDataInterface {
  const { id, name, created_at, status } = firewall
  return {
    cloudId: id,
    name,
    resourceCreatedTime: new Date(created_at),
    variant: firewall,
    resourceState:
      (status && ResourceStateMapper.FIREWALL.DO[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
  }
}
