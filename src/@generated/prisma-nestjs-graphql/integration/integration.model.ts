import { Field, Float } from '@nestjs/graphql'
import { ObjectType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import { CloudProvider } from '../prisma/cloud-provider.enum'
import { IntegrationStatus } from '../prisma/integration-status.enum'
import { GraphQLJSON, GraphQLJSONObject } from 'graphql-type-json'
import { IntegrationMethod } from '../prisma/integration-method.enum'
import { JobInfo } from '../job-info/job-info.model'
import { StatisticDaily } from '../statistic-daily/statistic-daily.model'
import { IntegrationCount } from './integration-count.output'
import { IntegrationType } from '../prisma/integration-type.enum'
import { TagInterface } from '@common/interfaces/tag.interface'

@ObjectType()
export class Integration {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: false })
  name!: string

  @Field(() => Int, { nullable: false })
  userId!: number

  @Field(() => Int, { nullable: false })
  orgId!: number

  @Field(() => CloudProvider, { nullable: false })
  provider!: keyof typeof CloudProvider

  @Field(() => IntegrationStatus, {
    nullable: false,
    defaultValue: 'INITIALIZING',
  })
  status!: keyof typeof IntegrationStatus

  @Field(() => String, { nullable: true })
  cloudIdentity!: string | null

  @Field(() => GraphQLJSON, { nullable: true })
  variant!: any | null

  @Field(() => GraphQLJSON, { nullable: true })
  credentials!: any | null

  @Field(() => GraphQLJSON, { nullable: true })
  curConfig!: any | null

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isConnected!: boolean

  @Field(() => Boolean, { nullable: false, defaultValue: true })
  isSyncHistorical!: boolean

  @Field(() => String, { nullable: true })
  message!: string | null

  @Field(() => Date, { nullable: true })
  lastSyncedTime!: Date | null

  @Field(() => IntegrationMethod, { nullable: false })
  integrationMethod!: keyof typeof IntegrationMethod

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isDeleted!: boolean

  @Field(() => Date, { nullable: true })
  lastConnectionTriggeredAt!: Date | null

  @Field(() => Int, { nullable: true })
  updatedBy!: number | null

  @Field(() => Date, { nullable: false })
  createdAt!: Date

  @Field(() => Date, { nullable: false })
  updatedAt!: Date

  @Field(() => [JobInfo], { nullable: true })
  jobInfo?: Array<JobInfo>

  @Field(() => [StatisticDaily], { nullable: true })
  StatisticDaily?: Array<StatisticDaily>

  @Field(() => IntegrationCount, { nullable: false })
  _count?: IntegrationCount

  @Field(() => Int, { nullable: true })
  parentId: number | null

  @Field(() => String, { nullable: true })
  parentName: string | null

  @Field(() => IntegrationType, {
    nullable: false,
    defaultValue: IntegrationType.MEMBER,
  })
  integrationType: keyof typeof IntegrationType

  @Field(() => [GraphQLJSONObject], { nullable: true })
  tags?: TagInterface[]

  @Field(() => Float, { nullable: true })
  costMtd?: number
}
