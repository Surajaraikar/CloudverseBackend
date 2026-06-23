import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { OrganizationTagConditionService } from '@modules/organization-tag-condition/organization-tag-condition.service'
import { CreateTagConditionArgs } from '@modules/organization-tag-condition/args/create-tag-condition.args'
import { DescribeTagsByOrganizationTagConditionsArgs } from '@modules/organization-tag-condition/args/describe-tags-by-organization-tag-conditions.args'
import { GraphQLJSON } from 'graphql-type-json'
import { UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'

@Resolver()
@UseGuards(PermissionsGuard)
export class OrganizationTagConditionResolver {
  constructor(
    private readonly organizationTagConditionService: OrganizationTagConditionService,
  ) {}

  // TODO: change the permission to create tag condition
  @Mutation(() => GraphQLJSON)
  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  async createOrganizationTagCondition(
    @CurrentUser() user: CurrentUserInterface,
    @Args() createTagConditionArgs: CreateTagConditionArgs,
  ) {
    return this.organizationTagConditionService.createTagCondition(
      user.orgId,
      createTagConditionArgs,
    )
  }

  @Query(() => GraphQLJSON)
  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  async describeOrganizationTagConditions(
    @CurrentUser() user: CurrentUserInterface,
    @Args()
    describeTagsByOrganizationTagConditionsArgs: DescribeTagsByOrganizationTagConditionsArgs,
  ) {
    return this.organizationTagConditionService.describeTags(
      user.orgId,
      describeTagsByOrganizationTagConditionsArgs,
    )
  }
}
