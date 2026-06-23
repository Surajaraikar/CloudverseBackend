import { Field, ObjectType } from '@nestjs/graphql'
import { IsArray } from 'class-validator'
import { ThresholdSettingTenantEntity } from './threshold-setting-tenant.entity'

@ObjectType()
export class ThresholdSettingEntity {
  @Field(() => [ThresholdSettingTenantEntity], { nullable: true })
  @IsArray()
  setting!: ThresholdSettingTenantEntity[]

  @Field(() => [String], { nullable: true })
  @IsArray()
  tags?: string[]
}
