import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import INetwork = google.cloud.compute.v1.INetwork

export default function GcpCeNetworksTransform(
  network: INetwork,
): ResourceDataInterface {
  const { id, name } = network
  return {
    name: name || String(id),
    cloudId: id as string,
    variant: network,
  }
}
