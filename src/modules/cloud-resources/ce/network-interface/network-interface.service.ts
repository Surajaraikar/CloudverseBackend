import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { google } from '@google-cloud/compute/build/protos/protos'
import {
  Instance,
  InstanceNetworkInterface,
  NetworkInterface,
} from '@aws-sdk/client-ec2'
import { VirtualMachine } from '@azure/arm-compute'
import { NetworkInterface as AzureNetworkInterface } from '@azure/arm-network'
import {
  DescribeInstancesResponseBodyInstancesInstance,
  DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet,
} from '@alicloud/ecs20140526'
import { Integration, ResourceData } from '@prisma/client'
import { PrismaService } from '../../../prisma/prisma.service'

import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { DoCeInstanceInterface } from '@common/interfaces/do/do-ce-instance.interface'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail.d'
import AwsCeNetworkInterfaceTranform from '@common/transforms/aws/ce-network-interface.transform'
import {
  AttachPrivateIpAdressInterface,
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import AzureCeNetworkInterfaceTransform from '@common/transforms/azure/ce-network-interface.transfor'
import {
  GcpCeAttachNetworkInterfaceDisplayTransform,
  AwsCeAttachNetworkInterfaceDisplayTransform,
  AzureCeAttachNetworkInterfaceDisplayTransform,
  DoCeAttachNetworkInterfaceDisplayTransform,
  AlcCeAttachNetworkInterfaceDisplayTransform,
  TccCeAttachNetworkInterfaceDisplayTransform,
} from '@common/transforms/asset-details/attach/ce-attach-network-interface.display.transform'
import IInstance = google.cloud.compute.v1.IInstance
import {
  AlcCeAttachPrivateIpDisplayTransform,
  AwsCeAttachPrivateIpDisplayTransform,
  AzureCeAttachPrivateIpDisplayTransform,
  TccCeAttachPrivateIpDisplayTransform,
} from '@common/transforms/asset-details/attach/ce-attach-private-ip-address.display.transform'
import AlcCeNetworkInterfaceTransform from '@common/transforms/alc/ce-network-interface.transform'
import TccCeNetworkInterfaceTransform from '@common/transforms/tcc/ce-network-interface.transform'
import { TccCeNetworkInterfaceInterface } from '@common/interfaces/tencent/tcc-ce-network-interface.interface'
import { TccCeInstanceInterface } from '@common/interfaces/tencent/tcc-ce-instance.interface'
import { TccCeNetworkInterfaceService } from './tcc/tcc.service'
import { AlcCeNetworkInterfaceService } from './alc/alc.service'
import { AwsCeNetworkInterfaceService } from './aws/aws.service'
import { AzureCeNetworkInterfaceService } from './azure/azure.service'

@Injectable()
export class NetworkInterfaceService implements CloudResourceInterface {
  constructor(
    private readonly awsCeNetworkInterfaceService: AwsCeNetworkInterfaceService,
    private readonly azureCeNetworkInterfaceService: AzureCeNetworkInterfaceService,
    private readonly alcCeNetworkInterfaceService: AlcCeNetworkInterfaceService,
    private readonly tccCeNetworkInterfaceService: TccCeNetworkInterfaceService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(NetworkInterfaceService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsNetworkInterfaces =
          await this.awsCeNetworkInterfaceService.fetchAll(integration)

        const awsTransformNetworkInterfaces =
          awsNetworkInterfaces?.cloudData?.map((networkInterface) => ({
            ...AwsCeNetworkInterfaceTranform(networkInterface),
            jobInfoId,
          }))

        return {
          cloudData: awsTransformNetworkInterfaces,
          regions: awsNetworkInterfaces.regions,
          syncStatus: awsNetworkInterfaces.syncStatus,
        }
      }

      case CloudProvider.AZURE: {
        const azNetworks = await this.azureCeNetworkInterfaceService.fetchAll(
          integration,
        )
        return azNetworks.map((network) => ({
          ...AzureCeNetworkInterfaceTransform(network),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcNetworks = await this.alcCeNetworkInterfaceService.fetchAll(
          integration,
        )
        return alcNetworks.map((network) => ({
          ...AlcCeNetworkInterfaceTransform(network),
          jobInfoId,
        }))
      }

      case CloudProvider.TCC: {
        const tccNetworks = await this.tccCeNetworkInterfaceService.fetchAll(
          integration,
        )
        return tccNetworks.map((eni) => ({
          ...TccCeNetworkInterfaceTransform(eni),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async listByCeInstanceId(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider
    const orgId = resourceData.jobInfo.integration.orgId
    const integrationId = resourceData.jobInfo.integrationId
    switch (provider) {
      case CloudProvider.AWS:
        return await this.listAWS(
          orgId,
          integrationId,
          resourceData.variant as Instance,
        )
      case CloudProvider.GCP:
        return await this.listGCP(resourceData?.variant as any as IInstance)
      case CloudProvider.AZURE:
        return await this.listAZURE(
          orgId,
          integrationId,
          resourceData.variant as any as VirtualMachine,
        )
      case CloudProvider.DO:
        return await this.listDO(
          resourceData.variant as any as DoCeInstanceInterface,
        )
      case CloudProvider.ALC:
        return await this.listALC(
          orgId,
          integrationId,
          resourceData.variant as any as DescribeInstancesResponseBodyInstancesInstance,
        )
      case CloudProvider.TCC: {
        return await this.listTCC(
          orgId,
          integrationId,
          resourceData.variant as unknown as TccCeInstanceInterface,
        )
      }
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  private async listGCP(instance: IInstance) {
    const allInterfaces = instance.networkInterfaces

    return allInterfaces.map((networkInterface) =>
      GcpCeAttachNetworkInterfaceDisplayTransform(networkInterface as any),
    )
  }

  private async listAWS(
    orgId: number,
    integrationId: number,
    instance: Instance,
  ) {
    const { NetworkInterfaces } = instance
    const niDb = await this.prisma.withExtension().resourceData.findMany({
      where: {
        isDeleted: false,
        jobInfo: {
          resourceType: {
            name: ResourceTypeEnum.CE_NETWORK_INTERFACE,
          },
          integration: {
            id: integrationId,
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
        cloudId: {
          in: NetworkInterfaces?.map((ni) => ni.NetworkInterfaceId),
        },
      },
    })

    const niDbObj = {}
    for (const ni of niDb) {
      niDbObj[ni.cloudId] = ni.id
    }

    return NetworkInterfaces.map(async (ni) => {
      const eIp = await this.getAwsEipByNetworkInterface(
        orgId,
        integrationId,
        ni,
      )

      const subnet = await this.getAwsSubnetByNetworkInterface(
        orgId,
        integrationId,
        ni,
      )
      return AwsCeAttachNetworkInterfaceDisplayTransform(
        niDbObj[ni.NetworkInterfaceId],
        eIp?.id,
        subnet?.id,
        ni as any,
      )
    })
  }

  private async listAZURE(
    orgId: number,
    integrationId: number,
    instance: VirtualMachine,
  ) {
    const {
      networkProfile: { networkInterfaces },
    } = instance

    const networkInterfaceIds = networkInterfaces?.map((n) => n?.id)

    try {
      const networkInterfacesDb = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            isDeleted: false,
            jobInfo: {
              resourceType: {
                name: ResourceTypeEnum.CE_NETWORK_INTERFACE,
              },
              integration: {
                id: integrationId,
                orgId,
                ...VALID_INTEGRATION_WHERE,
              },
            },
            cloudId: {
              in: networkInterfaceIds,
              mode: 'insensitive',
            },
          },
        })
      return networkInterfacesDb?.map(async (i) => {
        const subnet = await this.getAzureSubnetByNetworkInterface(
          orgId,
          integrationId,
          i.variant as any,
        )
        const eIp = await this.getAzureEipByNetworkInterface(
          orgId,
          integrationId,
          i.variant as any,
        )
        return AzureCeAttachNetworkInterfaceDisplayTransform(
          i.id,
          eIp?.id,
          subnet?.id,
          i.variant as any,
        )
      })
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async listALC(
    orgId: number,
    integrationId: number,
    instance: DescribeInstancesResponseBodyInstancesInstance,
  ) {
    const {
      networkInterfaces: { networkInterface },
    } = instance

    const niDb = await this.prisma.withExtension().resourceData.findMany({
      where: {
        isDeleted: false,
        jobInfo: {
          resourceType: {
            name: ResourceTypeEnum.CE_NETWORK_INTERFACE,
          },
          integration: {
            id: integrationId,
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
        cloudId: {
          in: networkInterface?.map((ni) => ni.networkInterfaceId),
        },
      },
    })

    const niDbObj = {}
    for (const ni of niDb) {
      niDbObj[ni.cloudId] = ni.id
    }

    return networkInterface.map(async (networkInterface) => {
      const eIp = await this.getALCEipByNetworkInterface(
        orgId,
        integrationId,
        networkInterface,
      )
      const subnet = await this.getALCSubnetByNetworkInterface(
        orgId,
        integrationId,
        networkInterface,
      )
      return AlcCeAttachNetworkInterfaceDisplayTransform(
        niDbObj[networkInterface.networkInterfaceId],
        eIp?.id,
        subnet?.id,
        networkInterface as any,
      )
    })
  }

  private async listDO(instance: DoCeInstanceInterface) {
    const allInterfaces = instance?.networks?.v4

    return allInterfaces.map((networkInterface) =>
      DoCeAttachNetworkInterfaceDisplayTransform(networkInterface as any),
    )
  }

  private async listTCC(
    orgId: number,
    integrationId: number,
    instance: TccCeInstanceInterface,
  ) {
    const allENIs = await this.prisma.withExtension().resourceData.findMany({
      where: {
        isDeleted: false,
        jobInfo: {
          resourceType: {
            name: ResourceTypeEnum.CE_NETWORK_INTERFACE,
          },
          integration: {
            id: integrationId,
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
      },
    })

    const eNIs = allENIs.filter((eni) => {
      return (
        (eni.variant as TccCeNetworkInterfaceInterface).Attachment
          .InstanceId === instance.InstanceId
      )
    })

    return eNIs.map((networkInterface) =>
      TccCeAttachNetworkInterfaceDisplayTransform(
        networkInterface.id,
        networkInterface.variant as TccCeNetworkInterfaceInterface,
      ),
    )
  }

  async listPrivateIpAddress(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider
    const orgId = resourceData.jobInfo.integration.orgId
    const integrationId = resourceData.jobInfo.integrationId

    switch (provider) {
      case CloudProvider.AWS:
        return await this.listPrivateIpAddressAWS(
          resourceData.variant as NetworkInterface,
        )
      case CloudProvider.AZURE:
        return await this.listPrivateIpAddressAZURE(
          orgId,
          integrationId,
          resourceData.variant as any as AzureNetworkInterface,
        )
      case CloudProvider.ALC:
        return await this.listPrivateIpAddressALC(
          resourceData.variant as DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet,
        )
      case CloudProvider.TCC: {
        return this.listPrivateIpAddressTCC(
          resourceData.variant as unknown as TccCeNetworkInterfaceInterface,
        )
      }
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  private async listPrivateIpAddressAWS(networkInterface: NetworkInterface) {
    const { PrivateIpAddresses } = networkInterface
    const privateIpAddresse = PrivateIpAddresses[0]
    return AwsCeAttachPrivateIpDisplayTransform(privateIpAddresse as any)
  }

  private async listPrivateIpAddressAZURE(
    orgId: number,
    integrationId: number,
    networkInterface: AzureNetworkInterface,
  ) {
    const { ipConfigurations } = networkInterface
    const ipConfiguration = ipConfigurations.length > 0 && ipConfigurations[0]
    try {
      const { publicIPAddress } = ipConfiguration
      const publicIPAddressDb = await this.prisma.resourceData.findFirst({
        where: {
          isDeleted: false,
          jobInfo: {
            resourceType: {
              name: ResourceTypeEnum.CE_ELASTIC_IP,
            },
            integration: {
              id: integrationId,
              orgId,
              ...VALID_INTEGRATION_WHERE,
            },
          },
          cloudId: {
            equals: publicIPAddress?.id,
          },
        },
      })
      return AzureCeAttachPrivateIpDisplayTransform(
        networkInterface,
        publicIPAddressDb?.variant as any,
      )
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async listPrivateIpAddressALC(
    networkInterface: DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet,
  ) {
    const {
      privateIpSets: { privateIpSet },
    } = networkInterface
    const privateIp = privateIpSet[0]
    return AlcCeAttachPrivateIpDisplayTransform(privateIp as any)
  }

  /**
   * List Tencent's instance-attached private IP addresses
   * @param networkInterface Tencent Elastic Network Interface
   */
  private async listPrivateIpAddressTCC(
    networkInterface: TccCeNetworkInterfaceInterface,
  ): Promise<AttachPrivateIpAdressInterface[]> {
    return (
      networkInterface.PrivateIpAddressSet?.map((privateIpAddressSpec) =>
        TccCeAttachPrivateIpDisplayTransform(privateIpAddressSpec),
      ) ?? []
    )
  }

  private async _getResourceByCloudId(
    orgId: number,
    integrationId: number,
    cloudId?: string,
  ): Promise<ResourceData> {
    if (!cloudId) return null
    return await this.prisma.resourceData.findFirst({
      where: {
        jobInfo: {
          integration: {
            id: integrationId,
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
        cloudId,
      },
    })
  }

  private async getAwsEipByNetworkInterface(
    orgId: number,
    integrationId: number,
    networkInterface: InstanceNetworkInterface,
  ): Promise<ResourceData> {
    return await this._getResourceByCloudId(
      orgId,
      integrationId,
      networkInterface?.Association?.PublicIp,
    )
  }

  private async getAwsSubnetByNetworkInterface(
    orgId: number,
    integrationId: number,
    networkInterface: InstanceNetworkInterface,
  ): Promise<ResourceData> {
    return await this._getResourceByCloudId(
      orgId,
      integrationId,
      networkInterface.SubnetId,
    )
  }

  private async getAzureEipByNetworkInterface(
    orgId: number,
    integrationId: number,
    networkInterface: AzureNetworkInterface,
  ): Promise<ResourceData> {
    return await this._getResourceByCloudId(
      orgId,
      integrationId,
      networkInterface.ipConfigurations?.[0]?.publicIPAddress?.id,
    )
  }

  private async getAzureSubnetByNetworkInterface(
    orgId: number,
    integrationId: number,
    networkInterface: AzureNetworkInterface,
  ): Promise<ResourceData> {
    return await this._getResourceByCloudId(
      orgId,
      integrationId,
      networkInterface.ipConfigurations?.[0]?.subnet?.id,
    )
  }

  private async getALCEipByNetworkInterface(
    orgId: number,
    integrationId: number,
    networkInterface: DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet,
  ): Promise<ResourceData> {
    console.log(
      'PUBLIC IP:',
      networkInterface?.associatedPublicIp?.publicIpAddress,
    )
    return await this._getResourceByCloudId(
      orgId,
      integrationId,
      networkInterface?.associatedPublicIp?.publicIpAddress,
    )
  }

  private async getALCSubnetByNetworkInterface(
    orgId: number,
    integrationId: number,
    networkInterface: AzureNetworkInterface,
  ): Promise<ResourceData> {
    //TODO
    return null
  }
}
