import { TagInterface } from '../interfaces/tag.interface'
import { TaggingOutputInterface } from '../interfaces/tagging-output.interface'
import { TagType } from '@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
export default function TagTransform(
  orgId: number,
  tagType: TagType,
  tags: TaggingOutputInterface[],
): TagInterface[] {
  return tags.map((tag) => {
    return {
      orgId,
      type: tagType,
      key: tag?.Key || '',
      value: tag?.Value || '',
    }
  })
}
