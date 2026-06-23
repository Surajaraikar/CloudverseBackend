import { FindManyResourceTypeArgs } from '../../@generated/prisma-nestjs-graphql/resource-type/find-many-resource-type.args'
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { ResourceTypeService } from './resource-type.service'
import { CreateResourceTypeInput } from './dto/create-resource-type.input'
import { ResourceType } from '../../@generated/prisma-nestjs-graphql/resource-type/resource-type.model'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '../../common/guards/permissions.guard'
import { UseGuards } from '@nestjs/common'
import { Permissions } from '../../common/decorators/permissions.decorator'

@Resolver(() => ResourceType)
export class ResourceTypeResolver {
  constructor(private readonly resourceTypeService: ResourceTypeService) {}

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => ResourceType)
  createResourceType(
    @Args('createResourceTypeInput')
    createResourceTypeInput: CreateResourceTypeInput,
  ) {
    return this.resourceTypeService.create(createResourceTypeInput)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Query(() => [ResourceType], { name: 'resourceTypes' })
  findAll(@Args() dto: FindManyResourceTypeArgs) {
    return this.resourceTypeService.findAll(dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Query(() => [ResourceType], { name: 'resourceTypesDashboard' })
  findResourceTypesDashboard(@Args() dto: FindManyResourceTypeArgs) {
    return this.resourceTypeService.findResourceTypesDashboard(dto)
  }
}
