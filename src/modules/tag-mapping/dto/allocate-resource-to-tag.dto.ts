import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class AllocateResourceToTagDto {
  @Field(() => String, { nullable: true })
  key?: string

  @Field(() => String, { nullable: true })
  value?: string

  @Field(() => [Int])
  assetsIds: number[]

  @Field(() => [Int], { nullable: true })
  tagIds?: number[]
}
