import { Tag } from '../../@generated/prisma-nestjs-graphql/tag/tag.model'
export default function TagMappingTransform(resourceRules, tags: Tag[]) {
  const tagMappingData = []
  for (const resourceRule of resourceRules) {
    const tagsRule = resourceRule?.tags || []
    if (tagsRule && tagsRule.length > 0) {
      for (const t of tagsRule) {
        const tagInfo = tags.find((item) => item.value == t)
        tagMappingData.push({
          resourceDataId: resourceRule?.cloudId,
          tagId: tagInfo.id,
        })
      }
    }
  }

  return tagMappingData
}
