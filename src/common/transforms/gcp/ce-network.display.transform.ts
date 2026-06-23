import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import INetwork = google.cloud.compute.v1.INetwork

export default function GcpCeNetworkDisplayTransform(
  network: INetwork,
): ResourceDataDisplayInterface {
  const { id } = network
  return {
    cloudId: id as string,
    routingMode: network.routingConfig.routingMode,
    MTU: network.mtu?.toString(),
    resourceCreatedTime: new Date(network.creationTimestamp),
  }
}
