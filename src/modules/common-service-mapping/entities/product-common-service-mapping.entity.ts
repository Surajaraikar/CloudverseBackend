import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ProductCommonServiceMappingEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => Int, { nullable: false })
  commonServiceId: number

  @Field(() => Int, { nullable: false })
  orgId: number

  @Field(() => Int, { nullable: false })
  productId: number

  @Field(() => Float, { nullable: true })
  percentValue?: number

  @Field(() => Date, { nullable: false })
  createdAt: Date

  @Field(() => Date, { nullable: false })
  updatedAt: Date

  @Field(() => Date, { nullable: true })
  createdBy?: number | null

  @Field(() => Date, { nullable: true })
  updatedBy: number | null

  @Field(() => Boolean, { nullable: false })
  isDeleted: boolean
}
