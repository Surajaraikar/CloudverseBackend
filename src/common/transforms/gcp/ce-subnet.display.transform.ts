import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import ISubnetwork = google.cloud.compute.v1.ISubnetwork

export default function GcpCeSubnetDisplayTransform(
  subnetwork: ISubnetwork,
): ResourceDataDisplayInterface {
  const { id } = subnetwork
  // FIXME: subnet is not pulled yet
  return {
    cloudId: id as string,
    name: subnetwork.name,
    status: subnetwork.state,
  }
}
