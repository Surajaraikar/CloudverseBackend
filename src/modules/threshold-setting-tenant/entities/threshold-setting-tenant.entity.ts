import { Field, Int, ObjectType, Float } from '@nestjs/graphql'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdCategoryEntity } from './threshold-category.entity'
import { ThresholdResourceEntity } from './threshold-resource.entity'

@ObjectType()
export class ThresholdSettingTenantEntity {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(() => Int, { nullable: true })
  orgId?: number

  @Field(() => Int, { nullable: true })
  thresholdCategoryId?: number

  @Field(() => Int, { nullable: true })
  thresholdResourceId?: number

  @Field(() => Float, { nullable: true })
  value?: number

  @Field(() => Float, { nullable: true })
  defaultValue?: number

  @Field(() => String, { nullable: true })
  unit?: string

  @Field(() => ThresholdType, { nullable: true })
  type?: keyof typeof ThresholdType

  @Field(() => Boolean, { nullable: true })
  status?: boolean

  @Field(() => Boolean, { nullable: true })
  display?: boolean

  @Field(() => Int, { nullable: true })
  rangeMin?: number

  @Field(() => Int, { nullable: true })
  rangeMax?: number

  @Field(() => Int, { nullable: true })
  updatedBy?: number

  @Field(() => Date, { nullable: true })
  createdAt?: Date | string

  @Field(() => Date, { nullable: true })
  updatedAt?: Date | string

  @Field(() => ThresholdCategoryEntity, { nullable: true })
  thresholdCategory?: ThresholdCategoryEntity

  @Field(() => ThresholdResourceEntity, { nullable: true })
  thresholdResource?: ThresholdResourceEntity
}
