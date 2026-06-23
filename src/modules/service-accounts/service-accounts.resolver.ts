import { Resolver, Query, Args, Int } from '@nestjs/graphql'
import { ServiceAccountsService } from './service-accounts.service'
import { ServiceAccount } from './entities/service-account.entity'
import { CurrentUser } from '../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../common/interfaces/current-user.interface'
import { Permissions } from '../../common/decorators/permissions.decorator'
import { UseGuards } from '@nestjs/common'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '../../common/guards/permissions.guard'
import { CloudProvider } from '../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import {PermissionType} from '@common/enums/permission-type.enum'

@Resolver(() => ServiceAccount)
export class ServiceAccountsResolver {
  constructor(
    private readonly serviceAccountsService: ServiceAccountsService,
  ) {}

  // TODO: need to review this resolver
  @Permissions(ACTION.ADD, RESOURCE.ACCOUNT)
  @UseGuards(PermissionsGuard)
  @Query(() => ServiceAccount, { name: 'serviceAccount' })
  findOne(
    @Args('id', { type: () => Int, nullable: true }) id: number,
    @Args('stackName', { type: () => String, nullable: true })
    stackName: string | null,
    @Args('provider', { type: () => CloudProvider, nullable: true })
    provider: CloudProvider,
    @Args('stackTemplateType', { type: () => PermissionType, nullable: true })
    stackTemplateType: PermissionType = PermissionType.BASIC,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.serviceAccountsService.findOneAndTriggerDiscovery(
      user.orgId,
      id,
      stackName,
      provider,
      stackTemplateType
    )
  }
}