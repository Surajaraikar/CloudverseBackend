import { google } from '@google-cloud/compute/build/protos/protos'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'
import IFirewall = google.cloud.compute.v1.IFirewall

export default function GcpCeFirewallTransform(
  firewall: IFirewall,
): ResourceDataInterface {
  const { id } = firewall
  return {
    cloudId: id as string,
    name: firewall.name,
    resourceCreatedTime: new Date(firewall.creationTimestamp),
    variant: firewall,
  }
}
