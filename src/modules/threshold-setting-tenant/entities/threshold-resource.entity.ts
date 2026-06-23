import { ObjectType, Field, Int } from '@nestjs/graphql'

@ObjectType()
export class ThresholdResourceEntity {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => Boolean, { nullable: true })
  status?: boolean

  @Field(() => Int, { nullable: true })
  thresholdCategoryId?: number

  @Field(() => Int, { nullable: true })
  position?: number

  @Field(() => Date, { nullable: true })
  createdAt?: Date | string

  @Field(() => Date, { nullable: true })
  updatedAt?: Date | string
}
