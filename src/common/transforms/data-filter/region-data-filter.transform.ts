import { RegionMapping } from '@prisma/client'
import { DataFilterType } from '../../types/data-filter'

export default function RegionDataFilterTransform(
  regions: RegionMapping[],
): DataFilterType[] {
  const hashMap = regions.reduce((prev, cur) => {
    const key = `${cur.name} - ${cur.city}`
    return {
      ...prev,
      [key]: prev[key] ? [...prev[key], cur.regionId] : [cur.regionId],
    }
  }, {})

  return Object.keys(hashMap).map((key) => ({
    label: key,
    value: hashMap[key],
  }))
  // return regions.map((r) => ({
  //   label: `${r.name} - ${r.city}`,
  //   value: r.regionId,
  // }))
}
