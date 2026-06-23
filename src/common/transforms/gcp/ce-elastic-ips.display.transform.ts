import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IAddress = google.cloud.compute.v1.IAddress

export default function GcpCeElasticIpDisplayTransform(
  address: IAddress,
): ResourceDataDisplayInterface {
  const { id, region, name } = address
  return {
    cloudId: id as string,
    name: name || String(id),
    variant: address,
    regionId: region.split('/').slice(-1)[0],
    zoneId: `regions/${region.split('/').slice(-1)[0]}`,
    ip: address.address,
    networkType: address.addressType,
    networkTier: address.networkTier,
    resourceCreatedTime: new Date(address.creationTimestamp),
    status: address.status,
  }
}
