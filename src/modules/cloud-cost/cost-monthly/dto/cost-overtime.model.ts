import { Field, Float, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class CostOvertimeModel {
  @Field(() => CloudProvider)
  provider: CloudProvider

  @Field(() => Float, { nullable: true, defaultValue: null })
  amountInUsd?: number

  @Field(() => Date)
  date: Date

  @Field(() => Float, { nullable: true, defaultValue: null })
  forecastInUsd?: number
}
