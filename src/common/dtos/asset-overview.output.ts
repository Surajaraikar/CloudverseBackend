import { Optional } from '@nestjs/common'
import { Field, Float, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AssetOverview {
  @Field(() => String)
  title: string

  @Field(() => Float)
  total?: number

  @Optional()
  @Field(() => Float, { nullable: true })
  ordered?: number

  @Optional()
  @Field(() => Float, { nullable: true })
  trend?: number
}
