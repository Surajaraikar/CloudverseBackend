import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { ThresholdSettingTenantService } from './threshold-setting-tenant.service'
import { CreateThresholdSettingTenantInput } from './dto/create-threshold-setting-tenant.input'
import { Permissions } from '@common/decorators/permissions.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { UseGuards } from '@nestjs/common'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CreateThresholdSettingTenantOutput } from './dto/create-threshold-setting-tenant.output'
import { ThresholdSettingEntity } from './entities/threshold-setting.entity'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdSettingTenantComponentValidation } from './validations/threshold-setting-tenant-component.validation'
import { ThresholdSettingOverview } from './dto/threshold-overview.dto'
import { ServiceThresholdSettingsEntity } from './entities/service-threshold-settings.entity'
import { SaveThresholdByServiceInput } from './dto/save-threshold-by-service.input'
import {
  AvailableServicesEntity,
  GroupedServicesEntity,
} from './entities/available-services.entity'

@Resolver('ThresholdSettingTenant')
export class ThresholdSettingTenantResolver {
  constructor(
    private readonly thresholdSettingTenantService: ThresholdSettingTenantService,
    private readonly thresholdSettingTenantComponentValidation: ThresholdSettingTenantComponentValidation,
  ) {}

  @Permissions(ACTION.MODIFY, RESOURCE.THRESHOLD_SETTING_TENANT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => CreateThresholdSettingTenantOutput, {
    name: 'saveThresholdSettingTenant',
  })
  async saveSetting(
    @Args('thresholdSettingTenantInput')
    input: CreateThresholdSettingTenantInput,
    @CurrentUser()
    user: CurrentUserInterface,
  ) {
    // nest validation pipe not work in graphql
    await this.thresholdSettingTenantComponentValidation.validate(input)
    return this.thresholdSettingTenantService.save(user, input)
  }

  @Permissions(ACTION.VIEW, RESOURCE.THRESHOLD_SETTING_TENANT)
  @UseGuards(PermissionsGuard)
  @Query(() => ThresholdSettingEntity, { name: 'getThresholdSettingTenant' })
  getSetting(
    @CurrentUser()
    user: CurrentUserInterface,
    @Args('type', { type: () => ThresholdType, nullable: false })
    type: ThresholdType,
  ): Promise<ThresholdSettingEntity> {
    return this.thresholdSettingTenantService.getSetting(user, type)
  }

  @Permissions(ACTION.VIEW, RESOURCE.THRESHOLD_SETTING_TENANT)
  @UseGuards(PermissionsGuard)
  @Query(() => ThresholdSettingOverview, { name: 'ThresholdOverview' })
  getOverview(
    @CurrentUser()
    user: CurrentUserInterface,
  ): Promise<ThresholdSettingOverview> {
    return this.thresholdSettingTenantService.getOverview(user)
  }

  /**
   * NEW SERVICE-BASED API: Get list of all available services (flat list)
   */
  @Permissions(ACTION.VIEW, RESOURCE.THRESHOLD_SETTING_TENANT)
  @UseGuards(PermissionsGuard)
  @Query(() => AvailableServicesEntity, {
    name: 'getAvailableThresholdServices',
  })
  getAvailableServices(): Promise<AvailableServicesEntity> {
    return this.thresholdSettingTenantService.getAvailableServices()
  }

  /**
   * NEW SERVICE-BASED API: Get list of all available services GROUPED by category
   */
  @Permissions(ACTION.VIEW, RESOURCE.THRESHOLD_SETTING_TENANT)
  @UseGuards(PermissionsGuard)
  @Query(() => GroupedServicesEntity, {
    name: 'getGroupedThresholdServices',
  })
  getGroupedServices(): Promise<GroupedServicesEntity> {
    return this.thresholdSettingTenantService.getGroupedServices()
  }

  /**
   * NEW SERVICE-BASED API: Get threshold settings by service name
   */
  @Permissions(ACTION.VIEW, RESOURCE.THRESHOLD_SETTING_TENANT)
  @UseGuards(PermissionsGuard)
  @Query(() => ServiceThresholdSettingsEntity, {
    name: 'getThresholdSettingByService',
  })
  getSettingByService(
    @CurrentUser()
    user: CurrentUserInterface,
    @Args('service', { type: () => String })
    service: string,
  ): Promise<ServiceThresholdSettingsEntity> {
    return this.thresholdSettingTenantService.getSettingByService(user, service)
  }

  /**
   * NEW SERVICE-BASED API: Save threshold settings by service name
   */
  @Permissions(ACTION.MODIFY, RESOURCE.THRESHOLD_SETTING_TENANT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => Boolean, { name: 'saveThresholdSettingByService' })
  async saveByService(
    @CurrentUser()
    user: CurrentUserInterface,
    @Args('input')
    input: SaveThresholdByServiceInput,
  ): Promise<boolean> {
    return this.thresholdSettingTenantService.saveByService(user, input)
  }
}
