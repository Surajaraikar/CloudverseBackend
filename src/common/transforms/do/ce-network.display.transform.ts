import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { DoCeNetworkInterface } from '../../interfaces/do'
export default function DoCeNetworkDisplayTransform(
  network: DoCeNetworkInterface,
): ResourceDataDisplayInterface {
  const { id, region: regionId, name, created_at } = network
  return {
    cloudId: id,
    variant: network,
    regionId,
    name,
    resourceCreatedTime: new Date(created_at),
  }
}
