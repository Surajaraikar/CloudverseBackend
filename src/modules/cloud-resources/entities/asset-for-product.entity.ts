import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import GraphQLJSON, { GraphQLJSONObject } from 'graphql-type-json'
import { TagInterface } from '../../../common/interfaces/tag.interface'
import { AssetUsageUnit } from '@common/enums/asset.enum'

@ObjectType()
class RegionEntity {
  @Field(() => String, { nullable: true })
  name: string

  @Field(() => String, { nullable: true })
  city: string

  @Field(() => String, { nullable: true })
  country: string

  @Field(() => String, { nullable: true })
  label?: string
}

@ObjectType()
class IntegrationEntity {
  @Field(() => String, { nullable: true })
  provider: string

  @Field(() => String, { nullable: true })
  isDeleted: string

  @Field(() => String, { nullable: true })
  name: string
}

@ObjectType()
class ResourceTypeEntity {
  @Field(() => String, { nullable: true })
  name: string

  @Field(() => String, { nullable: true })
  label: string
}

@ObjectType()
class JobInfoEntity {
  @Field(() => ResourceTypeEntity, { nullable: true })
  resourceType?: ResourceTypeEntity

  @Field(() => IntegrationEntity, { nullable: true })
  integration?: IntegrationEntity

  @Field(() => Int, { nullable: true })
  integrationId: number
}

@ObjectType()
export class AssetForProductEntity {
  @Field(() => Int, { nullable: false })
  id: number

  @Field(() => String, { nullable: false })
  cloudId: string

  @Field(() => String, { nullable: true })
  name?: string

  @Field(() => Int, { nullable: true })
  jobInfoId?: number

  @Field(() => JobInfoEntity, { nullable: true })
  jobInfo?: JobInfoEntity

  @Field(() => GraphQLJSON, { nullable: true })
  variant?: any | null

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isDeleted: boolean

  @Field(() => String, { nullable: false })
  resourceState: string

  @Field(() => Date, { nullable: true })
  resourceCreatedTime?: Date

  @Field(() => String, { nullable: true })
  regionId?: string

  @Field(() => RegionEntity, { nullable: true })
  region?: any | null

  @Field(() => String, { nullable: true })
  zoneId?: string

  @Field(() => Int, { nullable: true })
  createdBy?: number

  @Field(() => Int, { nullable: true })
  updatedBy?: number

  @Field(() => Date, { nullable: false })
  createdAt: Date

  @Field(() => Date, { nullable: false })
  updatedAt: Date

  @Field(() => Float, { defaultValue: 0, nullable: true })
  accruedCost?: number

  @Field(() => Float, { defaultValue: 0, nullable: true })
  onDemandCost?: number

  @Field(() => Float, { defaultValue: 0, nullable: true })
  usageQuantity?: number

  @Field(() => AssetUsageUnit, { defaultValue: AssetUsageUnit.HRS })
  usageUnit?: AssetUsageUnit

  @Field(() => Int, {
    nullable: true,
    description: 'Percent available to assign asset for product',
  })
  availablePercent?: number

  @Field(() => Int, {
    nullable: true,
    description: 'Percent value was assigned for asset in product ',
  })
  selectedValue?: number

  @Field(() => String, {
    nullable: true,
    description: 'The type of asset after assigned to Perspective',
  })
  assetType?: string

  @Field(() => [GraphQLJSONObject], { nullable: true })
  tags?: TagInterface[]
}
