import { Region } from '@aws-sdk/client-lightsail'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeRegionTransform(
  jobInfoId: number,
  rawData: Region[],
): ResourceDataInterface[] {
  return rawData.map((region) => {
    const { name } = region
    return {
      cloudId: name,
      variant: region,
      jobInfoId,
    }
  })
}
