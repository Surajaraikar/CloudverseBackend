import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PotentitalSavingSummaryReport {
  @Field(() => String, { nullable: false })
  url: string
}
