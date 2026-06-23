import { PermissionsGuard } from './../../common/guards/permissions.guard'
import { FindManyTagMappingArgs } from '../../@generated/prisma-nestjs-graphql/tag-mapping/find-many-tag-mapping.args'
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { TagMappingService } from './tag-mapping.service'
import { TagMappingEntity } from './entities/tag-mapping.entity'
import { Permissions } from '@common/decorators/permissions.decorator'
import { UseGuards } from '@nestjs/common'
import { ACTION, RESOURCE } from '@common/guards/permissions.guard'
import { AllocateResourceToTagDto } from './dto/allocate-resource-to-tag.dto'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'

@UseGuards(PermissionsGuard)
@Resolver(() => TagMappingEntity)
export class TagMappingResolver {
  constructor(private readonly tagMappingService: TagMappingService) {}

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [TagMappingEntity], { name: 'tagMapping' })
  findAll(@Args() dto: FindManyTagMappingArgs) {
    return this.tagMappingService.findAll(dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Mutation(() => Boolean, { name: 'allocateAssetToTag' })
  allocateAssetToTag(
    @CurrentUser() user: CurrentUserInterface,
    @Args() dto: AllocateResourceToTagDto,
  ) {
    return this.tagMappingService.allocateResourceToTag(user.orgId, dto)
  }
}
