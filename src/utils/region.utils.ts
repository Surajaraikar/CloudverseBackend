import _ from 'lodash'

namespace RegionUtils {
  export const getRegion = (variant) => {
    let region =
      _.get(variant, 'region.slug') ||
      _.get(variant, 'Placement.AvailabilityZone') ||
      _.get(variant, 'zone') ||
      _.get(variant, 'location')

    region = region.replace('zones/', '')
    return region
  }
}

export default RegionUtils
