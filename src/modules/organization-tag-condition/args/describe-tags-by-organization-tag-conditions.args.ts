import { ArgsType, Field } from '@nestjs/graphql'
import { OrganizationTagConditionNameEnum } from '@common/enums/organization-tag-condition-name.enum'

@ArgsType()
export class DescribeTagsByOrganizationTagConditionsArgs {
  @Field(() => OrganizationTagConditionNameEnum, {
    defaultValue: OrganizationTagConditionNameEnum.PRODUCTION_TAG,
  })
  name!: OrganizationTagConditionNameEnum
}
