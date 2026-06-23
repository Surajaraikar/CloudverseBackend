import { ResourceDataInterface } from './../../interfaces/resource-data.interface'
import { DoCeRegionInterface } from './../../interfaces/do/do-ce-region.inteface'
export default function DoCeRegionTransform(
  jobInfoId: number,
  data: DoCeRegionInterface[],
): ResourceDataInterface[] {
  return data
    .filter((region) => region.available) //Select region available
    .map((region) => {
      const { slug } = region
      return {
        cloudId: slug,
        variant: region,
        jobInfoId,
      }
    })
}
