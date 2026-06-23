import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcObjectStorageTransform(
  storage: any,
): ResourceDataInterface {
  const { name, region, creationDate } = storage
  if (storage.tag) {
    const tag = Object.keys(storage.tag)
    if (tag.length == 1 && tag[0] == 'undefined') {
      delete storage.tag
    }
  }
  // oss-ap-southeast-1
  const regionId = region.substring(4, region.length)
  return {
    cloudId: name,
    name: name,
    variant: storage,
    regionId: regionId,
    resourceCreatedTime: new Date(creationDate),
  }
}
