import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class SavingsPlanDetailEntity {
  @Field(() => Int)
  id: number

  @Field(() => String)
  identity: string

  @Field(() => CloudProvider)
  provider: CloudProvider

  @Field(() => String)
  integrationName: string

  @Field(() => String, { nullable: true })
  displayName: string

  @Field(() => String)
  integrationId: string

  @Field(() => Date)
  start: Date

  @Field(() => Date)
  end: Date

  @Field(() => String, { nullable: true })
  region?: string

  @Field(() => String, { nullable: true })
  instanceFamily?: string

  @Field(() => String)
  type: string

  @Field(() => String, { nullable: true })
  paymentOption?: string

  @Field(() => Float, { nullable: true })
  commitment?: number

  @Field(() => Float, { nullable: true })
  currentCommitment?: number

  @Field(() => Float, { nullable: true })
  netSavings?: number

  @Field(() => Float, { nullable: true })
  upfrontPaymentAmount?: number

  @Field(() => Float, { nullable: true })
  recurringPaymentAmount?: number

  @Field(() => Float, { nullable: true })
  utilizationPercent?: number

  @Field(() => Float, { nullable: true })
  cores?: number

  @Field(() => Float, { nullable: true })
  memory?: number

  @Field(() => Float, { nullable: true })
  disks?: number

  @Field(() => Float, { nullable: true })
  gpus?: number

  @Field(() => Boolean, { nullable: true })
  isAutoRenew?: boolean

  @Field(() => Float, { nullable: true })
  termDurationInSeconds?: number

  @Field(() => String)
  state: string
}
