import GraphQLJSON from 'graphql-type-json'
import { Field, Int, Float, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

@ObjectType()
export class ReportAssetRegion {
  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => String, { nullable: true })
  label?: string
}

@ObjectType()
export class BaseReportAssetEntity {
  // Field id
  @Field(() => GraphQLJSON, { nullable: false })
  id: string | number

  // Field name
  @Field(() => String, { nullable: true }) // ? Some assets do not have "name" (from Cloud Providers) and fallback value in transform stage (from MCP).
  name?: string
}

@ObjectType()
export class ReportAssetEntity extends BaseReportAssetEntity {
  // Field account
  @Field(() => String, { nullable: true })
  account?: string

  // Field provider
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  // Field region
  @Field(() => ReportAssetRegion, { nullable: true })
  region?: ReportAssetRegion

  // Field asset category
  @Field(() => String, { nullable: true })
  category?: string

  // Field cost
  @Field(() => Float, { nullable: true })
  totalCost?: number

  // Field status
  @Field(() => ResourceDataState, { nullable: true })
  status?: ResourceDataState

  // Field creation date
  @Field(() => Date, { nullable: true })
  createdAt?: Date

  // Field date
  @Field(() => Date, { nullable: true })
  date?: Date

  // Field data point's previous period's cost
  @Field(() => Float, { nullable: true })
  previousCost?: number

  // Field data point's cost difference
  @Field(() => Float, { nullable: true })
  costDifference?: number

  @Field(() => String, { nullable: true })
  perspectiveName?: string

  // Field usage
  @Field(() => Float, { nullable: true, defaultValue: 0 })
  usage?: number
}

@ObjectType()
export class ReportScheduleAssetEntity {
  // Field id
  @Field(() => Int, { nullable: true })
  id?: number

  // Field name
  @Field(() => String, { nullable: true })
  name: string

  // Field account
  @Field(() => String, { nullable: true })
  account?: string

  // Field provider
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  // Field region
  @Field(() => ReportAssetRegion, { nullable: true })
  region?: ReportAssetRegion

  // Field asset category
  @Field(() => String, { nullable: true })
  category?: string

  // Field cost
  @Field(() => Float, { nullable: true })
  totalCost?: number

  // Field status
  @Field(() => ResourceDataState, { nullable: true })
  status?: ResourceDataState

  // Field creation date
  @Field(() => Date, { nullable: true })
  createdAt?: Date

  // Field date
  @Field(() => String, { nullable: true })
  date?: string

  @Field(() => Float, { nullable: true })
  previousCost?: number

  @Field(() => Float, { nullable: true })
  costDifference?: number

  @Field(() => String, { nullable: true })
  perspectiveName?: string

  // Field usage
  @Field(() => Float, { nullable: true, defaultValue: 0 })
  usage?: number
}
