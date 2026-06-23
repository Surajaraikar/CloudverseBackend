import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IAddress = google.cloud.compute.v1.IAddress

export default function GcpCeElasticIpsTransform(
  address: IAddress,
): ResourceDataInterface {
  const { id, region, name } = address
  return {
    cloudId: id as string,
    name: name || String(id),
    variant: address,
    regionId: region && region.split('/').slice(-1)[0],
    zoneId: region && `regions/${region.split('/').slice(-1)[0]}`,
  }
}
