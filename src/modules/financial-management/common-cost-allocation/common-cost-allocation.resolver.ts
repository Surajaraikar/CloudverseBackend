import { CommonCostAllocationService } from './common-cost-allocation.service'
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CreateCommonCostAllocationArgs } from './args/create-common-cost-allocation.args'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { GraphQLJSON } from 'graphql-type-json'
import { CreateCommonCostAllocationOutput } from './dto/create-common-cost-allocation.output'
import { ListCommonCostAllocationDto } from './dto/list-common-cost-allocation.dto'
import { CommonCostAllocationListEntity } from './entities/common-cost-allocation-list.entity'
import { GetCommonCostAllocationArgs } from './args/get-common-cost-allocation.args'
import { ApplyCommonCostAllocationArgs } from './args/apply-common-cost-allocation.args'
import { UseGuards } from '@nestjs/common'
import { Permissions } from '@common/decorators/permissions.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'

@Resolver()
@UseGuards(PermissionsGuard)
export class CommonCostAllocationResolver {
  constructor(
    private readonly commonCostAllocationService: CommonCostAllocationService,
  ) {}

  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => CommonCostAllocationListEntity, {
    name: 'listCommonCostAllocation',
  })
  async listCommonCostAllocation(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: ListCommonCostAllocationDto,
  ) {
    return await this.commonCostAllocationService.list(user, dto.period)
  }

  // TODO: change type return
  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => CreateCommonCostAllocationOutput)
  async createCommonCostAllocation(
    @CurrentUser() user: CurrentUserInterface,
    @Args()
    input: CreateCommonCostAllocationArgs,
  ) {
    return this.commonCostAllocationService.create(
      user,
      input.createCommonCostAllocationInput,
    )
  }

  // query common cost allocation detail
  // @Query(() => CommonCostAllocationDetailOutput)
  @Permissions(ACTION.VIEW, RESOURCE.ALLOCATION_MANAGEMENT)
  @Query(() => GraphQLJSON)
  async getCommonCostAllocationDetail(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: GetCommonCostAllocationArgs,
  ) {
    return this.commonCostAllocationService.getCommonCostAllocationDetail(
      user,
      input.getCommonCostAllocationInput,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ALLOCATION_MANAGEMENT)
  @Mutation(() => Boolean)
  async applyCommonCostAllocation(
    @CurrentUser() user: CurrentUserInterface,
    @Args() input: ApplyCommonCostAllocationArgs,
  ) {
    return this.commonCostAllocationService.applyCommonCostAllocation(
      user,
      input.applyCommonCostAllocationInput,
    )
  }
}
