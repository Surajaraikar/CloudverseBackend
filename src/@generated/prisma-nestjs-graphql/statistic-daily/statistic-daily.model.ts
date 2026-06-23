import { Field } from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import { StatisticalTypeEnum } from '../prisma/statistical-type.enum'
import { CloudProvider } from '../prisma/cloud-provider.enum'
import { Float } from '@nestjs/graphql'
import { Integration } from '../integration/integration.model'

@ObjectType()
export class StatisticDaily {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => Date, { nullable: false })
  date!: Date

  @Field(() => StatisticalTypeEnum, { nullable: false })
  type!: keyof typeof StatisticalTypeEnum

  @Field(() => CloudProvider, { nullable: false })
  provider!: keyof typeof CloudProvider

  @Field(() => Float, { nullable: false })
  value!: number

  @Field(() => String, { nullable: true })
  unit!: string | null

  @Field(() => Int, { nullable: true })
  jobInfoId!: number | null

  @Field(() => Int, { nullable: true })
  integrationId!: number | null

  @Field(() => String, { nullable: true })
  resourceDrilldownType?: string | null

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isDeleted!: boolean

  @Field(() => Date, { nullable: false })
  createdAt!: Date

  @Field(() => Date, { nullable: false })
  updatedAt!: Date

  @Field(() => Integration, { nullable: true })
  integration?: Integration | null
}
