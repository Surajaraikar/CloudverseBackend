import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ThresholdSettingOverview {
  @Field(() => Int, { nullable: true })
  category?: number

  @Field(() => Int, { nullable: true })
  total?: number

  @Field(() => Int, { nullable: true })
  userCustomised?: number

  @Field(() => String, { nullable: true })
  lastUpdated?: string
}
