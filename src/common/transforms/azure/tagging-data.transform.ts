import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import _ from 'lodash'
import { TaggingDataInterface } from '../../../common/interfaces/tagging-data.interface'

export default function AzureTaggingDataTransform(
  resourceData: ResourceDataInterface[],
): TaggingDataInterface[] {
  const results: TaggingDataInterface[] = []
  for (const r of resourceData) {
    results.push({
      cloudId: r.cloudId,
      region: r.regionId,
      tags: getDataElementFromResource(r, 'tags'),
    })
  }
  return results.filter((i) => !!i)
}

const getDataElementFromResource = (
  resource: ResourceDataInterface,
  element: string,
) => {
  return _.get(resource?.variant, element) || ''
}
