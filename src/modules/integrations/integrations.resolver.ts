import { UseGuards } from '@nestjs/common'
import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql'

import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '@common/guards/permissions.guard'
import { JobOutput } from '@common/dtos/job.ouput'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { Permissions } from '@common/decorators/permissions.decorator'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CloudAuthService } from '../cloud-auth/cloud-auth.service'
import { CallbackIntegrationDto } from '../cloud-auth/dto/callback-integration.dto'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { FindFirstIntegrationArgs } from '@generated/prisma-nestjs-graphql/integration/find-first-integration.args'

import { MultipleIntegration } from './entities/multiple-integration.entity'
import { IntegrationsService } from './integrations.service'
import { CreateIntegrationInput } from './dto/create-integration.input'
import { FindManyIntegrationDto } from './dto/find-many-integration.dto'
import { UpdateIntegrationInputDto } from './dto/update-integration.input'
import { CreateManyIntegrationsInput } from './dto/create-many-integrations.input'
import { CreateManyIntegrationsOutput } from './dto/create-many-integrations.output'
import { IntegrationSafeOutput } from '@common/dtos/integration-safe.output'
import { FindAllIntegrationForSetupWizardOutput } from './dto/find-all-for-setup-wizard.output'
import { FindAllIntegrationForSetupWizardDto } from './dto/find-all-for-setup-wizard.dto'
import { AccountSettingOverview } from './dto/account-overview.dto'
import { GcpProjectHierarchyDto } from './dto/gcp-project-hierarchy.dto'
import { GetGcpProjectHierarchy } from './dto/get-gcp-project-hierarchy.input'
import { GetScriptToGrantPermissionDto } from './dto/get-script-to-grant-permission.dto'
import { AzureSubscriptionsDto } from './dto/azure-subscriptions.dto'
import { GetAzureSubscriptionsInput } from './dto/get-azure-subscriptions.input'
import { IntegrationStatus } from '../../@generated/prisma-nestjs-graphql/prisma/integration-status.enum'
import { CloudProvider } from '../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { DatabricksStorageConfigurationScript } from './dto/databrick-storage-script.dto'
import { DatabricksLogDeliveryConfigurationScript } from './dto/databrick-log-configuration-script.dto'
import { GetDatabricksLogDeliveryConfigurationScriptInput } from './dto/get-databricks-log-configuration-script.input'
import { OCIUserAndPermissionScript } from './dto/oci-user-permission-script.dto'

@Resolver(() => Integration)
export class IntegrationsResolver {
  constructor(
    private readonly integrationsService: IntegrationsService,
    private readonly cloudAuthService: CloudAuthService,
  ) {}

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => IntegrationSafeOutput)
  createIntegration(
    @Args('createIntegrationInput')
    createIntegrationInput: CreateIntegrationInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.createAndAutoDiscovery(
      user.orgId,
      user.id,
      createIntegrationInput,
      user.orgName,
    )
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => CreateManyIntegrationsOutput)
  createManyIntegrations(
    @Args('createManyIntegrationsInput')
    createManyIntegrationsInput: CreateManyIntegrationsInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.createAndAutoDiscoveryMany(
      user.orgId,
      user.id,
      createManyIntegrationsInput,
      user.orgName,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Query(() => [IntegrationSafeOutput], { name: 'integrations' })
  async findAll(
    @Args() dto: FindManyIntegrationDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.integrationsService.findAll(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Query(() => IntegrationSafeOutput, { name: 'integration' })
  findOne(
    @Args() dto: FindFirstIntegrationArgs,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.getIntegration(user.orgId, dto)
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => IntegrationSafeOutput)
  updateIntegrationAccess(
    @Args('id', { type: () => Int }) id: number,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.updateAccessThenCreateJobs(
      user.orgId,
      user.id,
      id,
    )
  }

  @Permissions(ACTION.DELETE, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => [MultipleIntegration], { name: 'removeIntegration' })
  removeIntegration(
    @Args('ids', { type: () => [Int] }) ids: number[],
    @Args('isFullDelete', { type: () => Boolean }) isFullDelete: boolean,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.remove(
      user.orgId,
      user.id,
      ids,
      isFullDelete,
    )
  }

  // @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  // @UseGuards(PermissionsGuard)
  @Mutation(() => IntegrationSafeOutput, { nullable: true })
  @UseGuards(ExternalAuthGuard)
  async callbackIntegration(
    @Args('callbackIntegrationDto')
    callbackIntegrationDto: CallbackIntegrationDto,
  ) {
    const iAfter = await this.cloudAuthService.callback(callbackIntegrationDto)
    if (
      // We dont need to trigger auto discovery for Azure
      callbackIntegrationDto.provider !== CloudProvider.AZURE &&
      iAfter?.status === IntegrationStatus.UNCONFIRMED
    ) {
      await this.integrationsService.triggerAutoDiscovery(
        iAfter.orgId,
        iAfter.updatedBy,
        iAfter.id,
      )
    }
    return iAfter
  }

  // confirm here
  // @Permissions(ACTION.MODIFY, RESOURCE.ACCOUNT)
  // @UseGuards(PermissionsGuard)
  // @Mutation(() => Integration)
  // checkIntegrationAccess(
  //   @Args('id', { type: () => Int }) id: number,
  //   @CurrentUser() user: CurrentUserInterface,
  // ) {
  //   return this.integrationsService.updateAccessThenCreateJobs(user.orgId, user.id, id)
  // }

  @Permissions(ACTION.ACTIVATE, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => [MultipleIntegration], { name: 'reActivate' })
  reActivate(
    @Args('ids', { type: () => [Int] }) ids: number[],
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.reActivate(user.orgId, user.id, ids)
  }

  // confirm here
  // @Mutation(() => JobOutput)
  // syncDataByIntegrationId(
  //   @Args('integrationId', { type: () => Int, nullable: true })
  //   integrationId: number,
  //   @CurrentUser() user: CurrentUserInterface,
  // ) {
  //   return this.integrationsService.syncDataByIntegrationId(
  //     user.orgId,
  //     user.id,
  //     integrationId,
  //   )
  // }

  @Permissions(ACTION.MODIFY, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Mutation(() => IntegrationSafeOutput)
  updateIntegration(
    @Args('id', { type: () => Int, nullable: false }) id: number,
    @Args('updateIntegrationInputDto') dto: UpdateIntegrationInputDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.updateIntegrationCredentials(
      user.orgId,
      user.id,
      id,
      dto,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Query(() => Boolean, { name: 'testConnection' })
  checkConnection(
    @Args('id', { type: () => Int, nullable: false }) id: number,
    @Args('updateIntegrationInputDto') dto: UpdateIntegrationInputDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.integrationsService.checkConnection(user.orgId, id, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Query(() => [FindAllIntegrationForSetupWizardOutput], {
    name: 'integrationsForSetupWizard',
  })
  async findAllForSetupWizard(
    @Args() dto: FindAllIntegrationForSetupWizardDto,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.integrationsService.findAllForSetupWizard(user.orgId, dto)
  }

  @Permissions(ACTION.VIEW, RESOURCE.ACCOUNT)
  @Query(() => AccountSettingOverview, { name: 'AccountOverview' })
  async getAccountOverview(
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<AccountSettingOverview> {
    return await this.integrationsService.getAccountOverview(user)
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @Query(() => GcpProjectHierarchyDto, { name: 'getGcpProjectHierarchy' })
  async getGcpProjectHierarchy(
    @CurrentUser() user: CurrentUserInterface,
    @Args('getGcpProjectHierarchy') dto: GetGcpProjectHierarchy,
  ): Promise<GcpProjectHierarchyDto> {
    return this.cloudAuthService.getBillingAccountHierarchy(user.orgId, dto)
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @Query(() => AzureSubscriptionsDto, {
    name: 'getSubscriptionsByBillingAccount',
  })
  async getSubscriptionsByBillingAccount(
    @CurrentUser() user: CurrentUserInterface,
    @Args('getSubscriptionsByBillingAccount') dto: GetAzureSubscriptionsInput,
  ): Promise<AzureSubscriptionsDto> {
    return this.cloudAuthService.getAzureSubscriptions(user.orgId, dto)
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @Query(() => String, { name: 'getScriptToGrantPermission' })
  async getScriptToGrantPermission(
    @CurrentUser() user: CurrentUserInterface,
    @Args('getScriptToGrantPermission') dto: GetScriptToGrantPermissionDto,
  ): Promise<string> {
    return this.cloudAuthService.getScriptToGrantPermission(user.orgId, dto)
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @Query(() => String, { name: 'getScriptToEnableApi' })
  async getScriptToEnableApi(
    @CurrentUser() user: CurrentUserInterface,
    @Args('projectIds', { nullable: true, type: () => [String] })
    projectIds?: string[],
  ): Promise<string> {
    return this.cloudAuthService.getScriptToEnableApi(projectIds)
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @Query(() => DatabricksStorageConfigurationScript, {
    name: 'getDatabricksStorageConfigurationScript',
  })
  async getAddingAccountDataBrickAccountScript(): Promise<DatabricksStorageConfigurationScript> {
    return this.cloudAuthService.getDatabricksStorageConfigurationScript()
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @Query(() => DatabricksLogDeliveryConfigurationScript, {
    name: 'getDatabricksLogDeliveryConfigurationScript',
  })
  async getDatabricksLogDeliveryConfigurationScript(
    @Args('getDatabricksLogDeliveryConfigurationScript')
    dto: GetDatabricksLogDeliveryConfigurationScriptInput,
    @CurrentUser() user: CurrentUserInterface,
  ): Promise<DatabricksLogDeliveryConfigurationScript> {
    return this.cloudAuthService.getDatabricksLogDeliveryConfigurationScript(
      dto,
      user.orgId,
    )
  }

  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @Query(() => OCIUserAndPermissionScript, {
    name: 'getOciUserAndPermissionScript',
  })
  async getOciCreateUserScript(): Promise<OCIUserAndPermissionScript> {
    return this.cloudAuthService.getOciUserAndPermissionScript()
  }
}
