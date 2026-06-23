import { SecurityGroup } from '@aws-sdk/client-ec2'
import { NetworkSecurityGroup } from '@azure/arm-network'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import AlcCeSecurityGroupTransform from '@common/transforms/alc/ce-security-group.transform'
import {
  AlcCeAttachSecurityGroupPermissionDisplayTransform,
  AwsCeAttachSecurityGroupPermissionDisplayTransform,
  AzureCeAttachSecurityGroupPermissionDisplayTransform,
  HuaweiCeAttachSecurityGroupPermissionDisplayTransform,
  TccCeAttachSecurityGroupPermissionDisplayTransform,
} from '@common/transforms/asset-details/attach/ce-attach-security-group-permission.display.transform'
import AwsCeSecurityGroupTransform from '@common/transforms/aws/ce-security-group.transform'
import AzureCeSecurityGroupTransform from '@common/transforms/azure/ce-security-group.transform'
import HuaweiCeSecurityGroupTransform from '@common/transforms/huawei/ce-security-group.transform'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail.d'
import { AlcCeSecurityGroupService } from './alc/alc.service'
import { AwsCeSecurityGroupService } from './aws/aws.service'
import { AzureCeSecurityGroupService } from './azure/azure.service'
import { HuaweiCeSecurityGroupService } from './huawei/huawei.service'
import { IAlcSecurityGroup } from '@common/interfaces/alc/alc-security-group.interface'
import { TccCeSecurityGroupService } from './tcc/tcc.service'
import TccCeSecurityGroupTransform from '@common/transforms/tcc/ce-security-group.transform'
import { TccCeSecurityGroupInterface } from '@common/interfaces/tencent/tcc-ce-security-group.interface'

@Injectable()
export class SecurityGroupsService implements CloudResourceInterface {
  constructor(
    private readonly awsCeSecurityGroupService: AwsCeSecurityGroupService,
    private readonly azureCeSecurityGroupService: AzureCeSecurityGroupService,
    private readonly alcCeSecurityGroupService: AlcCeSecurityGroupService,
    private readonly huaweiCeSecurityGroupService: HuaweiCeSecurityGroupService,
    private readonly tccCeSecurityGroupService: TccCeSecurityGroupService,
  ) {}

  private logger = new Logger(SecurityGroupsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsSecurityGroups = await this.awsCeSecurityGroupService.fetchAll(
          integration,
        )

        const awsTransformSecurityGroups = awsSecurityGroups?.cloudData?.map(
          (securityGroup) => ({
            ...AwsCeSecurityGroupTransform(securityGroup),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformSecurityGroups,
          regions: awsSecurityGroups.regions,
          syncStatus: awsSecurityGroups.syncStatus,
        }
      }

      case CloudProvider.AZURE: {
        const azureSecurityGroups =
          await this.azureCeSecurityGroupService.fetchAll(integration)

        return azureSecurityGroups.map((securityGroup) => ({
          ...AzureCeSecurityGroupTransform(securityGroup),
          jobInfoId,
        }))
      }

      case CloudProvider.HUAWEI: {
        const huaweiSecurityGroups =
          await this.huaweiCeSecurityGroupService.fetchAll(integration)

        return huaweiSecurityGroups.map((securityGroup) => ({
          ...HuaweiCeSecurityGroupTransform(securityGroup),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcSecurityGroups = await this.alcCeSecurityGroupService.fetchAll(
          integration,
        )

        return alcSecurityGroups.map((securityGroup) => ({
          ...AlcCeSecurityGroupTransform(securityGroup),
          jobInfoId,
        }))
      }

      case CloudProvider.TCC: {
        const tccSecurityGroups = await this.tccCeSecurityGroupService.fetchAll(
          integration,
        )
        return tccSecurityGroups.map((sg) => ({
          ...TccCeSecurityGroupTransform(sg),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async listSecurityGroupPermissions(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider

    switch (provider) {
      case CloudProvider.AWS:
        return await this.listSecurityGroupPermissionsAWS(
          resourceData.variant as SecurityGroup,
        )
      case CloudProvider.AZURE:
        return await this.listSecurityGroupPermissionsAZURE(
          resourceData.variant as any as NetworkSecurityGroup,
        )

      case CloudProvider.ALC:
        return await this.listSecurityGroupPermissionsALC(
          resourceData.variant as any as IAlcSecurityGroup,
        )

      case CloudProvider.TCC:
        return await this.listSecurityGroupPermissionsTCC(
          resourceData.variant as any as TccCeSecurityGroupInterface,
        )
      case CloudProvider.HUAWEI:
        return await HuaweiCeAttachSecurityGroupPermissionDisplayTransform(
          resourceData.variant,
        )

      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  private async listSecurityGroupPermissionsAWS(securityGroup: SecurityGroup) {
    return AwsCeAttachSecurityGroupPermissionDisplayTransform(securityGroup)
  }

  private async listSecurityGroupPermissionsAZURE(
    securityGroup: NetworkSecurityGroup,
  ) {
    return AzureCeAttachSecurityGroupPermissionDisplayTransform(securityGroup)
  }

  private async listSecurityGroupPermissionsALC(
    securityGroup: IAlcSecurityGroup,
  ) {
    return AlcCeAttachSecurityGroupPermissionDisplayTransform(securityGroup)
  }

  private async listSecurityGroupPermissionsTCC(
    securityGroup: TccCeSecurityGroupInterface,
  ) {
    return TccCeAttachSecurityGroupPermissionDisplayTransform(securityGroup)
  }
}
