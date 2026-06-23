import { TencentRegionsEnum } from '@common/enums/tencent-regions.enum'

namespace TccUtils {
  export const getRegionFromZone = (zone: string) => {
    // Explanation: Zone: "ap-hongkong-3" -> Region: "ap-hongkong"
    return zone.split('-').slice(0, 2).join('-')
  }

  export const getAllRegions = (): string[] => {
    return Object.values(TencentRegionsEnum)
  }
}

export default TccUtils
