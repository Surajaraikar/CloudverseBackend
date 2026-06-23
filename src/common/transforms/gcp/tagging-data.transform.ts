import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import _ from 'lodash'
import { TaggingDataInterface } from '../../../common/interfaces/tagging-data.interface'

export default function GcpTaggingDataTransform(
  resourceData: ResourceDataInterface[],
): TaggingDataInterface[] {
  const results: TaggingDataInterface[] = []
  for (const r of resourceData) {
    results.push({
      cloudId: r.cloudId,
      zone: getDataElementFromResource(r, 'zone'),
      labels: getDataElementFromResource(r, 'labels'),
      labelFingerprint: getDataElementFromResource(r, 'labelFingerprint'),
    })
  }
  return results.filter((i) => !!i)
}

const getDataElementFromResource = (
  resource: ResourceDataInterface,
  element: string,
) => {
  let data = _.get(resource?.variant, element)

  if (element == 'zone') data = data.replace('zones/', '')
  return data
}
