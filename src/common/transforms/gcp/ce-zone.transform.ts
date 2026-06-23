import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IZone = google.cloud.compute.v1.IZone

export default function GcpCeZonesTransform(
  jobInfoId: number,
  rawData: IZone[],
): ResourceDataInterface[] {
  return rawData.map((zone) => {
    const { id } = zone
    return {
      cloudId: id as string,
      variant: zone,
      jobInfoId,
    }
  })
}
