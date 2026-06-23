import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IRegion = google.cloud.compute.v1.IRegion

export default function GcpCeRegionsTransform(
  jobInfoId: number,
  rawData: IRegion[],
): ResourceDataInterface[] {
  return rawData.map((region) => {
    const { id } = region
    return {
      cloudId: id as string,
      variant: region,
      jobInfoId,
    }
  })
}
