import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

/**
 * Detailed threshold setting for a specific resource
 */
@ObjectType()
export class ThresholdSettingDetailEntity {
  @Field(() => Int)
  id: number

  @Field(() => Int)
  thresholdCategoryId: number

  @Field(() => Int)
  thresholdResourceId: number

  @Field(() => String)
  categoryName: string

  @Field(() => String)
  resourceName: string

  @Field(() => String)
  resourceLabel: string

  @Field(() => Float)
  value: number

  @Field(() => String)
  unit: string

  @Field(() => Int)
  period: number

  @Field(() => Float, { nullable: true })
  rangeMin?: number

  @Field(() => Float, { nullable: true })
  rangeMax?: number

  @Field(() => Int)
  position: number
}

/**
 * Service-based threshold settings grouped by variant
 */
@ObjectType()
export class ServiceThresholdSettingsEntity {
  @Field(() => String)
  service: string

  @Field(() => [ThresholdSettingDetailEntity])
  idle: ThresholdSettingDetailEntity[]

  @Field(() => [ThresholdSettingDetailEntity])
  underutilized: ThresholdSettingDetailEntity[]

  @Field(() => [ThresholdSettingDetailEntity])
  purchasePlanning: ThresholdSettingDetailEntity[]

  @Field(() => [ThresholdSettingDetailEntity], { nullable: true })
  other?: ThresholdSettingDetailEntity[]
}

