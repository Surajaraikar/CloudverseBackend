import { ObjectType, Field } from '@nestjs/graphql'

@ObjectType()
export class PageInfo {
  @Field(() => Number)
  currentPage: number

  @Field(() => Boolean)
  hasNextPage: boolean

  @Field(() => Boolean)
  hasPrevPage: boolean

  @Field(() => Number)
  nodeCount: number
}
