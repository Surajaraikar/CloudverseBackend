import { UseGuards } from '@nestjs/common'
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { Permissions } from '@common/decorators/permissions.decorator'
import { ACTION, PermissionsGuard, RESOURCE } from '@common/guards/permissions.guard'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { TagManagementOverviewInput } from './dto/tag-management-overview.input'
import { TagManagementInventoryInput } from './dto/tag-management-inventory.input'
import { UpsertTagManagementDictionaryInput } from './dto/upsert-tag-management-dictionary.input'
import { UpsertTagManagementPolicyInput } from './dto/upsert-tag-management-policy.input'
import {
  TagManagementCanonicalTagEntity,
  TagManagementInventoryRowEntity,
  TagManagementOverviewEntity,
  TagManagementPolicySummaryEntity,
} from './entities/tag-management.entity'
import { TagManagementService } from './tag-management.service'

@Resolver()
@UseGuards(PermissionsGuard)
export class TagManagementResolver {
  constructor(private readonly tagManagementService: TagManagementService) {}

  @Permissions(ACTION.VIEW, RESOURCE.NAVIGATOR_GOVERNANCE)
  @Query(() => TagManagementOverviewEntity)
  async tagManagementOverview(
    @Args() input: TagManagementOverviewInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<TagManagementOverviewEntity> {
    return this.tagManagementService.overview(user, input.sampleLimit)
  }

  @Permissions(ACTION.VIEW, RESOURCE.NAVIGATOR_GOVERNANCE)
  @Query(() => [TagManagementInventoryRowEntity])
  async tagManagementInventory(
    @Args() input: TagManagementInventoryInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<TagManagementInventoryRowEntity[]> {
    return this.tagManagementService.inventory(user, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.NAVIGATOR_GOVERNANCE)
  @Query(() => [TagManagementCanonicalTagEntity])
  async tagManagementDictionary(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<TagManagementCanonicalTagEntity[]> {
    return this.tagManagementService.dictionary(user)
  }

  @Permissions(ACTION.VIEW, RESOURCE.NAVIGATOR_GOVERNANCE)
  @Query(() => TagManagementPolicySummaryEntity)
  async tagManagementPolicySummary(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<TagManagementPolicySummaryEntity> {
    return this.tagManagementService.policySummary(user)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.NAVIGATOR_GOVERNANCE)
  @Mutation(() => TagManagementCanonicalTagEntity)
  async upsertTagManagementDictionaryTag(
    @Args('input') input: UpsertTagManagementDictionaryInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<TagManagementCanonicalTagEntity> {
    return this.tagManagementService.upsertDictionaryTag(user, input)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.NAVIGATOR_GOVERNANCE)
  @Mutation(() => TagManagementPolicySummaryEntity)
  async upsertTagManagementPolicy(
    @Args('input') input: UpsertTagManagementPolicyInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<TagManagementPolicySummaryEntity> {
    return this.tagManagementService.upsertPolicy(user, input)
  }
}
