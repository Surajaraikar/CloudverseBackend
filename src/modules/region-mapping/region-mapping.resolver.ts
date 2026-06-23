import { UseGuards } from '@nestjs/common'
import { Args, Query, Resolver } from '@nestjs/graphql'

import {
  ACTION,
  RESOURCE,
  PermissionsGuard,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { RegionMapping } from '@generated/prisma-nestjs-graphql/region-mapping/region-mapping.model'
import { FindManyRegionMappingArgs } from '@generated/prisma-nestjs-graphql/region-mapping/find-many-region-mapping.args'
import { RegionMappingService } from './region-mapping.service'

@Resolver(() => RegionMapping)
export class RegionMappingResolver {
  constructor(private readonly regionMappingService: RegionMappingService) {}

  @Query(() => [RegionMapping], { name: 'regionMappings' })
  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_LIST_VIEW)
  @UseGuards(PermissionsGuard)
  findAll(@Args() dto: FindManyRegionMappingArgs) {
    return this.regionMappingService.findAll(dto)
  }
}
