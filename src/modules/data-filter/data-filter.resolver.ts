import { CustomDataFilterSchema } from './schema-validation/custom-data-filter.schema'
import { JoiValidationPipe } from '@common/pipes/joi-validation.pipe'
import { DataFilterQueryDto } from './dto/data-filter-query.dto'
import { Args, Int, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { FilterTypeEnum } from '@common/enums/filter-types.enum'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { DataFilterService } from './data-filter.service'
import { DataFilter } from './entities/data-filter.entity'
import { CustomDataFilterInput } from './dto/custom-data-filter.input.dto'
import { Logger, UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { PreConditionFilter } from '@modules/data-filter/dto/pre-condition-filter'

@Resolver()
export class DataFilterResolver {
  constructor(private readonly dataFilterService: DataFilterService) {}
  private logger = new Logger(DataFilterResolver.name)

  @UseGuards(PermissionsGuard)
  // TODO: [RBAC] pass permission if there is Asset-View or Recommendation-View
  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [DataFilter], { name: 'dataFilter' })
  async filterByOrg(
    @CurrentUser() user: CurrentUserInterface,
    @Args('filterType', {
      type: () => FilterTypeEnum,
      nullable: false,
    })
    filterType: FilterTypeEnum,
    @Args('dataFilterQuery', { type: () => DataFilterQueryDto, nullable: true })
    query: DataFilterQueryDto,

    @Args('preConditions', {
      type: () => [PreConditionFilter],
      nullable: true,
    })
    preConditions?: [PreConditionFilter],

    @Args('perspectiveId', {
      type: () => Int,
      nullable: true,
    })
    perspectiveId?: number,
  ) {
    return await this.dataFilterService.dataFilter(
      user.orgId,
      filterType,
      query,
      user.accessToken,
      preConditions,
      perspectiveId,
    )
  }

  @UseGuards(PermissionsGuard)
  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [DataFilter], { name: 'customDataFilter' })
  async customFilterDataByOrg(
    @CurrentUser() user: CurrentUserInterface,
    @Args('filterInput', new JoiValidationPipe(CustomDataFilterSchema))
    filterInput: CustomDataFilterInput,
  ) {
    return await this.dataFilterService.getCustomDataFilter(
      user.orgId,
      user.id,
      filterInput,
      user.accessToken,
    )
  }
  @UseGuards(PermissionsGuard)
  @Permissions(ACTION.VIEW, RESOURCE.ASSETS_DETAILS)
  @Query(() => [DataFilter], { name: 'lineItemDataFilter' })
  async lineItemDataFilter(
    @CurrentUser() user: CurrentUserInterface,
    @Args('filterInput')
    filterInput: CustomDataFilterInput,
  ) {
    try {
      const filterData = await this.dataFilterService.getLineItemsFilter(
        user.orgId,
        filterInput,
      )
      return filterData
    } catch (error) {
      this.logger.warn(
        `Error fetching line item data filter for org ${user.orgId}: ${error}`,
      )
      return []
    }
  }
}
