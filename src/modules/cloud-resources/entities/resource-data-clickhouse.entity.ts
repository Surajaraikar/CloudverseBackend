import { GraphQLJSONObject } from 'graphql-type-json'
import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { TagInterface } from '@common/interfaces/tag.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ObjectType()
export class ClickhouseIntegrationEntity {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  provider?: CloudProvider

  @Field(() => Boolean, { nullable: true })
  isDeleted?: boolean
}

@ObjectType()
export class ClickhouseResourceTypeEntity {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  label?: string
}

@ObjectType()
export class ClickhouseJobInfoEntity {
  @Field(() => ClickhouseIntegrationEntity, { nullable: true })
  integration?: ClickhouseIntegrationEntity

  @Field(() => Int, { nullable: true })
  integrationId?: number

  @Field(() => ClickhouseResourceTypeEntity, { nullable: true })
  resourceType?: ClickhouseResourceTypeEntity
}

@ObjectType()
export class ClickhouseRegionEntity {
  @Field(() => String, { nullable: true })
  regionId?: string

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  city?: string

  @Field(() => String, { nullable: true })
  country?: string

  @Field(() => String, { nullable: true })
  label?: string
}

@ObjectType()
export class ResourceDataClickhouseModel {
  @Field(() => String)
  id: string

  @Field(() => String)
  cloudId: string

  @Field(() => String, { nullable: true })
  regionId?: string

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  resourceState?: string

  @Field(() => String, { nullable: true })
  zoneId?: string

  @Field(() => GraphQLJSONObject, { nullable: true })
  variant?: Record<string, unknown>

  @Field(() => [GraphQLJSONObject], { nullable: true })
  tags?: TagInterface[]

  @Field(() => Float, { nullable: true })
  accruedCost?: number

  @Field(() => Float, { nullable: true })
  cost?: number

  @Field(() => ClickhouseRegionEntity, { nullable: true })
  region?: ClickhouseRegionEntity

  @Field(() => ClickhouseJobInfoEntity, { nullable: true })
  jobInfo?: ClickhouseJobInfoEntity

  @Field(() => String, { nullable: true })
  machineType?: string

  @Field(() => Date, { nullable: true })
  resourceCreatedTime?: Date

  @Field(() => Date, { nullable: true })
  createdAt?: Date

  @Field(() => Date, { nullable: true })
  updatedAt?: Date
}
