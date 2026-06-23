import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoCeNetworkInterface } from '../../interfaces/do'

export default function DoCeNetworkTransform(
  network: DoCeNetworkInterface,
): ResourceDataInterface {
  const { id, region: regionId, name, created_at } = network
  return {
    cloudId: id,
    variant: network,
    regionId,
    name,
    resourceCreatedTime: new Date(created_at),
  }
}
