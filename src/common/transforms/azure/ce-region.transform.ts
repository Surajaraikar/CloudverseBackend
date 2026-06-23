import { Location } from '@azure/arm-subscriptions'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeRegionTransform(
  jobInfoId: number,
  rawData: Location[],
): ResourceDataInterface[] {
  return rawData.map((region) => {
    const { id, name: regionId, displayName } = region
    return {
      cloudId: id,
      variant: region,
      name: displayName,
      regionId,
      jobInfoId,
    }
  })
}
