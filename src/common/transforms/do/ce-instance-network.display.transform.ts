import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'

export default function DoCeInstanceNetworkDisplayTransform(
  network: any,
): ResourceDataDisplayInterface {
  return {
    cloudId: network?.ip_address,
    networkType: network?.type || '',
    ip: network?.ip_address || '',
    netmask: network?.netmask || '',
    gateway: network.gateway || '',
  }
}
