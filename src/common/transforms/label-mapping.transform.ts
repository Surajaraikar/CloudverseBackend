import { Tag } from '../../@generated/prisma-nestjs-graphql/tag/tag.model'
export default function LabelMappingTransform(resourceData, tags: Tag[]) {
  const labelMappingData = []
  for (const resource of resourceData) {
    if (resource.labels) {
      for (const key of Object.keys(resource.labels)) {
        const tagInfo = tags.find(
          (item) => item.key == key && item.value == resource.labels[key],
        )
        if (tagInfo) {
          if (resource.isPod) {
            labelMappingData.push({
              containerPodId: resource.id,
              containerNamespaceId: resource.containerNamespaceId,
              tagId: tagInfo.id,
            })
          } else {
            labelMappingData.push({
              containerNamespaceId: resource.id,
              tagId: tagInfo.id,
            })
          }
        }
      }
    }
  }

  return labelMappingData
}
