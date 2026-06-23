import { AzureCeElasticIpService } from './azure/azure.service'
import { DoCeElasticIpService } from './do/do.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
  ResourceDataDisplayInterface,
} from '@common/interfaces/resource-data.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import DoCeElasticIpTransform from '@common/transforms/do/ce-elastic-ips.transform'
import { GcpCeElasticIpsService } from './gcp/gcp.service'
import GcpCeElasticIpsTransform from '@common/transforms/gcp/ce-elastic-ips.transform'
import { AwsCeElasticIpService } from './aws/aws.service'
import AwsCeElasticIpTransform from '@common/transforms/aws/ce-elastic-ip.transform'
import AzureCeElasticIpTransform from '@common/transforms/azure/ce-elastic-ip.transform'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { google } from '@google-cloud/compute/build/protos/protos'
import GcpCeElasticIpDisplayTransform from '@common/transforms/gcp/ce-elastic-ips.display.transform'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { PrismaService } from '../../../prisma/prisma.service'
import { DoCeInstanceInterface } from '@common/interfaces/do'
import { VirtualMachine } from '@azure/arm-compute'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { IPConfiguration, NetworkManagementClient } from '@azure/arm-network'
import { AzureUtils } from '../../../../utils'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import AzureCeElasticIpDisplayTransform from '@common/transforms/azure/ce-elastic-ip.display.transform'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import GcpUtils from '../../../../utils/gcp.utils'
import DoCeElasticIpDisplayTransform from '@common/transforms/do/ce-elastic-ips.display.transform'
import DoCeInstanceNetworkDisplayTransform from '@common/transforms/do/ce-instance-network.display.transform'
import AwsCeElasticIpDisplayTransform from '@common/transforms/aws/ce-elastic-ip.display.transform'
import { Instance } from '@aws-sdk/client-ec2'
import { AlcCeElasticIpService } from './alc/alc.service'
import AlcCeElasticIpTransform from '@common/transforms/alc/ce-elastic-ip.transform'
import { HuaweiCeElasticIpsService } from './huawei/huawei.service'
import HuaweiCeElasticIpTransform from '@common/transforms/huawei/ce-elastic-ip.transform'
import { TccCeElasticIpsService } from './tcc/tcc.service'
import TccCeElasticIpTransform from '@common/transforms/tcc/ce-elastic-ip.transform'
import IInstance = google.cloud.compute.v1.IInstance
import { SecurityService } from '../../../security/security.service'

@Injectable()
export class ElasticIpsService implements CloudResourceInterface {
  constructor(
    private readonly doCeElasticIpService: DoCeElasticIpService,
    private readonly gcpCeElasticIpsService: GcpCeElasticIpsService,
    private readonly awsCeElasticIpService: AwsCeElasticIpService,
    private readonly azureCeElasticIpService: AzureCeElasticIpService,
    private readonly alcCeElasticIpService: AlcCeElasticIpService,
    private readonly huaweiCeElasticIpService: HuaweiCeElasticIpsService,
    private readonly tccCeElasticIpService: TccCeElasticIpsService,
    private readonly securityService: SecurityService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(ElasticIpsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsElasticIps = await this.awsCeElasticIpService.fetchAll(
          integration,
        )
        const awsTransformElasticIps = awsElasticIps?.cloudData?.map((eIp) => ({
          ...AwsCeElasticIpTransform(eIp),
          jobInfoId,
        }))

        return {
          cloudData: awsTransformElasticIps,
          regions: awsElasticIps.regions,
          syncStatus: awsElasticIps.syncStatus,
        }
      }
      case CloudProvider.GCP: {
        const gcpElasticIps = await this.gcpCeElasticIpsService.fetchAll(
          integration,
        )
        return gcpElasticIps.map((eIp) => ({
          ...GcpCeElasticIpsTransform(eIp),
          jobInfoId,
        }))
      }
      case CloudProvider.DO: {
        const doElasticIps = await this.doCeElasticIpService.fetchAll(
          integration,
        )
        return doElasticIps.map((eIp) => ({
          ...DoCeElasticIpTransform(eIp),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azElasticIps = await this.azureCeElasticIpService.fetchAll(
          integration,
        )
        const res = []
        for (const eIp of azElasticIps) {
          res.push({
            ...(await AzureCeElasticIpTransform(eIp)),
            jobInfoId,
          })
        }
        return res
      }

      case CloudProvider.HUAWEI: {
        const huaweiElasticIps = await this.huaweiCeElasticIpService.fetchAll(
          integration,
        )

        return huaweiElasticIps.map((eIp) => ({
          ...HuaweiCeElasticIpTransform(eIp),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcElasticIps = await this.alcCeElasticIpService.fetchAll(
          integration,
        )

        return alcElasticIps.map((eIp) => ({
          ...AlcCeElasticIpTransform(eIp),
          jobInfoId,
        }))
      }
      case CloudProvider.TCC: {
        const tccElasticIps = await this.tccCeElasticIpService.fetchAll(
          integration,
        )
        return tccElasticIps.map((eIp) => ({
          ...TccCeElasticIpTransform(eIp),
          jobInfoId,
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async listByCeInstanceId(
    resourceData: PrismaResourceDataDetail,
  ): Promise<any> {
    const provider = resourceData.jobInfo.integration.provider
    const orgId = resourceData.jobInfo.integration.orgId
    const integration = resourceData.jobInfo.integration
    switch (provider) {
      case CloudProvider.AWS:
        return await this.listAWS(resourceData.variant as Instance)
      case CloudProvider.GCP:
        return await this.listGCP(
          orgId,
          integration.id,
          resourceData.variant as any,
        )
      case CloudProvider.AZURE:
        return await this.listAzure(
          orgId,
          integration,
          resourceData.variant as any,
        )
      case CloudProvider.DO:
        return this.listDO(resourceData.variant as any as DoCeInstanceInterface)
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  async extractVariant(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider

    switch (provider) {
      case CloudProvider.AWS: {
        return AwsCeElasticIpDisplayTransform(resourceData.variant as any)
      }

      case CloudProvider.GCP: {
        return GcpCeElasticIpDisplayTransform(resourceData.variant as any)
      }

      case CloudProvider.AZURE: {
        const ipData = await AzureCeElasticIpDisplayTransform(
          resourceData.variant as any,
        )
        return ipData
      }

      case CloudProvider.DO: {
        return DoCeElasticIpDisplayTransform(resourceData.variant as any)
      }
      default: {
        this.logger.warn(
          `Extract variant for provider ${provider} is not implemented.`,
        )
        return {}
      }
    }
  }

  private listAWS(instance: Instance): ResourceDataDisplayInterface[] {
    const { PublicIpAddress, PrivateIpAddress } = instance
    return [
      {
        cloudId: PrivateIpAddress,
        networkType: 'Private',
        ip: PrivateIpAddress,
      },
      {
        cloudId: PublicIpAddress,
        networkType: 'Public',
        ip: PublicIpAddress,
      },
    ]
  }

  async listGCP(orgId: number, integrationId: number, instance: IInstance) {
    const internalIps: ResourceDataDisplayInterface[] =
      instance.networkInterfaces?.map((network) => ({
        cloudId: null,
        ip: network.networkIP,
        // TODO: Find subnet and get network type and tire of the subnet
        networkType: 'INTERNAL',
        networkTire: network.accessConfigs?.[0]?.networkTier,
      })) || []

    const allElasticIps = await this.prisma
      .withExtension()
      .resourceData.findMany({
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
        },
      })
    const filteredEIps = GcpUtils.filterResourceByUsers(
      allElasticIps,
      instance.name,
      'instances',
    )

    const filteredTransformed = filteredEIps.map((eip) =>
      GcpCeElasticIpDisplayTransform(eip.variant as any),
    )
    return internalIps.concat(filteredTransformed)
  }

  async listAzure(orgId: number, integration, instance: VirtualMachine) {
    const networkInterfaces = instance.networkProfile.networkInterfaces
    const networkIdsList = networkInterfaces.map((network) =>
      network.id.toLowerCase(),
    )
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const { subscriptionId, tenantId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    const networkClient = new NetworkManagementClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      subscriptionId,
    )

    const networkInterfacesList = await Promise.all(
      networkIdsList.map((networkId) =>
        networkClient.networkInterfaces.get(
          networkId.split('/')[4],
          networkId.split('/').pop(),
        ),
      ),
    )
    const idList = []
    const attachedPrivateIps = []
    for (const networkInterface of networkInterfacesList) {
      const ipConfigurations: IPConfiguration[] =
        networkInterface.ipConfigurations
      for (const ipConfiguration of ipConfigurations) {
        const { id, privateIPAddress } = ipConfiguration
        attachedPrivateIps.push({
          cloudId: id,
          networkType: 'private',
          ip: privateIPAddress || '',
        })
        const publicIpAddress = ipConfiguration.publicIPAddress
        if (publicIpAddress) {
          const { id } = publicIpAddress
          idList.push(id)
        }
      }
    }
    const prismaVolumes = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          isDeleted: false,
          jobInfo: {
            integration: {
              orgId,
              ...VALID_INTEGRATION_WHERE,
            },
          },
          cloudId: {
            in: idList,
            mode: 'insensitive',
          },
        },
      })

    return [
      ...attachedPrivateIps,
      ...prismaVolumes.map((ip) =>
        AzureCeElasticIpDisplayTransform(ip.variant as any),
      ),
    ]
  }
  private listDO(variant: DoCeInstanceInterface) {
    const networkV4: [any] = variant?.networks?.v4 || []
    return networkV4?.map((network) =>
      DoCeInstanceNetworkDisplayTransform(network),
    )
  }
}
