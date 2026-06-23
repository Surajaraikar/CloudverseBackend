import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IDisk = google.cloud.compute.v1.IDisk

export default function GcpCeVolumeDisplayTransform(
  volume: IDisk,
): ResourceDataDisplayInterface {
  const { id, zone } = volume
  return {
    cloudId: id as string,
    regionId: zone?.split('/')[1].split('-').slice(0, -1).join('-'),
    zoneId: zone?.split('/')[1],
    size: Number(volume.sizeGb),
    unit: 'GB',
    diskType: volume.type.split('/').slice(-1)[0],
    resourceCreatedTime: new Date(volume.creationTimestamp),
    tags: Object.values(volume.labels),
  }
}
