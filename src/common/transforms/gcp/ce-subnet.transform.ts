import { google } from '@google-cloud/compute/build/protos/protos'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import ISubnetwork = google.cloud.compute.v1.ISubnetwork

export default function GcpCeSubnetTransform(
  subnet: ISubnetwork,
): ResourceDataInterface {
  const { id, region } = subnet

  return {
    cloudId: id as string,
    name: subnet.name,
    resourceCreatedTime: new Date(subnet.creationTimestamp),
    variant: subnet,
    regionId: region.split('/').slice(-1)[0],
    zoneId: `regions/${region.split('/').slice(-1)[0]}`,
  }
}
