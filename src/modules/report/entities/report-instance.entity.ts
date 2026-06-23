import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ReportInstanceEntity {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => Date, { nullable: true })
  createdAt?: Date

  @Field(() => Boolean, { nullable: true })
  isDeleted?: boolean

  @Field(() => Int, { nullable: true })
  resourcesCount?: number

  @Field(() => Int, { nullable: true })
  resourcesDiff?: number

  @Field(() => Float, { nullable: true })
  totalCost?: number

  @Field(() => Float, { nullable: true })
  costDiff?: number
}
