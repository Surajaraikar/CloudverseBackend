import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IDisk = google.cloud.compute.v1.IDisk

export default function GcpCeVolumesTransform(
  volume: IDisk,
): ResourceDataInterface {
  const { id, zone, name } = volume
  return {
    name: name || String(id),
    cloudId: id as string,
    variant: volume,
    regionId: zone?.split('/')[1].split('-').slice(0, -1).join('-'),
    zoneId: zone?.split('/')[1],
  }
}
