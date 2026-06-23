import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsPositive } from 'class-validator'
import {
  OrganizationTagConditionEnum,
  OrganizationTagConditionNameEnum,
} from '@common/enums/organization-tag-condition-name.enum'

@ArgsType()
export class CreateTagConditionArgs {
  @Field(() => OrganizationTagConditionNameEnum, {
    defaultValue: OrganizationTagConditionNameEnum.PRODUCTION_TAG,
  })
  name!: OrganizationTagConditionNameEnum

  @Field(() => String, { nullable: true })
  description?: string

  @Field(() => OrganizationTagConditionEnum, {
    defaultValue: OrganizationTagConditionEnum.SOME,
  })
  condition?: OrganizationTagConditionEnum

  @Field(() => [Int], { nullable: false })
  @IsPositive({ each: true })
  tagIds!: Array<number>
}
