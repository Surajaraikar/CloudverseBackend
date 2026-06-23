import { TagType } from '../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
export interface TagInterface {
  id?: number
  orgId: number
  type: TagType
  key: string
  value: string
  name?: string
}
