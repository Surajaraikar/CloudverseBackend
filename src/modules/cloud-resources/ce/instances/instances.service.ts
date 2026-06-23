import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import AzureCeInstanceDisplayTransform from '../../../../common/transforms/azure/ce-instance.display.transform'
import AzureCeInstanceTransform from '../../../../common/transforms/azure/ce-instance.transform'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { VALID_INTEGRATION_WHERE } from '../../../../common/constants/queries/integration.query'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { DoCeInstanceInterface } from '../../../../common/interfaces/do'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import AwsCeInstanceDisplayTransform from '../../../../common/transforms/aws/ce-instance.display.transform'
import AwsCeInstanceTransform from '../../../../common/transforms/aws/ce-instance.transform'
import DoCeImageDisplayTransform from '../../../../common/transforms/do/ce-image.display.transform'
import DoCeInstanceDisplayTransform from '../../../../common/transforms/do/ce-instance.display.transform'
import DoCeInstanceTransform from '../../../../common/transforms/do/ce-instance.transform'
import GcpCeInstanceDisplayTransform from '../../../../common/transforms/gcp/ce-instance.display.transform'
import GcpCeInstanceTransform from '../../../../common/transforms/gcp/ce-instance.transform'
import { PrismaResourceDataDetail } from '../../../../common/types/cloud-resource-detail'
import { PrismaService } from '../../../prisma/prisma.service'
import { AwsCeInstanceService } from './aws/aws.service'
import { AzureCeInstanceService } from './azure/azure.service'
import { DoCeInstanceService } from './do/do.service'
import { GcpCeInstanceService } from './gcp/gcp.service'
import GcpUtils from '../../../../utils/gcp.utils'
import { google } from '@google-cloud/compute/build/protos/protos'
import { ResourceTypeEnum } from '../../../../common/enums/resource-types.enum'
import { ResourceData } from '../../../../@generated/prisma-nestjs-graphql/resource-data/resource-data.model'
import GcpCeImageDisplayTransform from '../../../../common/transforms/gcp/ce-image.display.transform'
import IInstance = google.cloud.compute.v1.IInstance
import IAttachedDisk = google.cloud.compute.v1.IAttachedDisk
import AwsCeImageDisplayTransform from '../../../../common/transforms/aws/ce-image.display.transform'
import { Instance } from '@aws-sdk/client-ec2'
import AzureCeImageDisplayTransform from '../../../../common/transforms/azure/ce-image.display.transform'
import { VirtualMachine } from '@azure/arm-compute'
import { HuaweiCeInstanceService } from './huawei/huawei.service'
import HuaweiCeInstanceTransform from '../../../../common/transforms/huawei/ce-instance.transform'
import AlcCeInstanceTransform from '../../../../common/transforms/alc/ce-instance.transform'
import { AlcCeInstanceService } from './alc/alc.service'
import TccCeInstanceTransform from '@common/transforms/tcc/ce-instance.transform'
import TccCeInstanceDisplayTransform from '@common/transforms/tcc/ce-instance.display.transform'
import { TccCeInstanceService } from './tcc/tcc.services'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'

@Injectable()
export class InstancesService implements CloudResourceInterface {
  constructor(
    private readonly awsCeInstanceService: AwsCeInstanceService,
    private readonly gcpCeInstanceService: GcpCeInstanceService,
    private readonly doCeInstanceService: DoCeInstanceService,
    private readonly azureCeInstanceService: AzureCeInstanceService,
    private readonly tccCeInstanceService: TccCeInstanceService,
    private readonly huaweiCeInstanceService: HuaweiCeInstanceService,
    private readonly alcCeInstanceService: AlcCeInstanceService,
    private readonly securityService: SecurityService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(InstancesService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsInstances = await this.awsCeInstanceService.fetchAll(
          integration,
        )

        const awsTransformInstances = awsInstances?.cloudData?.map(
          (instance) => ({
            ...AwsCeInstanceTransform(instance),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformInstances,
          regions: awsInstances.regions,
          syncStatus: awsInstances.syncStatus,
        }
      }
      case CloudProvider.GCP: {
        const gcpInstances = await this.gcpCeInstanceService.fetchAll(
          integration,
        )
        return gcpInstances.map((instance) => ({
          ...GcpCeInstanceTransform(instance),
          jobInfoId,
        }))
      }
      case CloudProvider.DO: {
        const doInstances = await this.doCeInstanceService.fetchAll(integration)
        return doInstances.map((instance) => ({
          ...DoCeInstanceTransform(instance),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azInstances = await this.azureCeInstanceService.fetchAll(
          integration,
        )

        const { credentials } = integration
        const decryptedCredentials = await this.securityService.decrypt(
          credentials as CipherData,
        )

        const res = []
        for (const instance of azInstances)
          res.push({
            ...(await AzureCeInstanceTransform(decryptedCredentials, instance)),
            jobInfoId,
          })
        return res
      }
      case CloudProvider.TCC: {
        const tccInstances = await this.tccCeInstanceService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of tccInstances) {
          res.push({
            ...TccCeInstanceTransform(instance),
            jobInfoId,
          })
        }
        return res
      }
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiCeInstanceService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiCeInstanceTransform(instance),
            jobInfoId,
          })
        return res
      }
      case CloudProvider.ALC: {
        const alcInstances = await this.alcCeInstanceService.fetchAll(
          integration,
        )
        return alcInstances.map((instance) => ({
          ...AlcCeInstanceTransform(instance),
          jobInfoId,
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async extractVariant(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider
    const orgId = resourceData.jobInfo.integration.orgId
    const integration = resourceData.jobInfo.integration

    switch (provider) {
      case CloudProvider.GCP: {
        return await GcpCeInstanceDisplayTransform(resourceData.variant as any)
      }
      case CloudProvider.AWS: {
        const result = AwsCeInstanceDisplayTransform(
          resourceData.variant as any,
        )
        return result
      }
      case CloudProvider.DO: {
        return DoCeInstanceDisplayTransform(resourceData.variant as any)
      }
      case CloudProvider.AZURE: {
        const instanceData = await AzureCeInstanceDisplayTransform(
          resourceData.variant as any,
        )
        // const disks = await this.findAzureAttachedVolumes(
        //   orgId,
        //   resourceData.variant as any,
        // )
        // const instance = resourceData.variant as any as VirtualMachine
        // const networkInterfaces = instance.networkProfile?.networkInterfaces
        // const networks = await this.findAzureAttachedIPs(
        //   integration,
        //   orgId,
        //   networkInterfaces,
        // )
        return instanceData
      }
      case CloudProvider.TCC: {
        const instanceData = TccCeInstanceDisplayTransform(
          resourceData.variant as any,
        )
        return instanceData
      }
      default: {
        this.logger.warn(
          `Extract variant for provider ${provider} is not implemented.`,
        )
        return {}
      }
    }
  }

  async getImage(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider
    const orgId = resourceData.jobInfo.integration.orgId
    const integrationId = resourceData.jobInfo.integrationId

    switch (provider) {
      case CloudProvider.AWS: {
        return AwsCeImageDisplayTransform(resourceData.variant as Instance)
      }
      case CloudProvider.DO: {
        const instance =
          resourceData.variant as unknown as DoCeInstanceInterface
        return DoCeImageDisplayTransform(instance.image)
      }
      case CloudProvider.GCP: {
        const instance = resourceData.variant as IInstance
        const attachedDisk = instance.disks.find((disk) => disk.boot === true)
        const bootDisk = await this.findGcpBootDisk(
          orgId,
          integrationId,
          attachedDisk,
          resourceData.name,
        )
        return bootDisk?.variant?.sourceImage
          ? GcpCeImageDisplayTransform(
              GcpUtils.getImageFromLink(bootDisk.variant.sourceImage),
            )
          : null
      }
      case CloudProvider.AZURE: {
        return AzureCeImageDisplayTransform(
          resourceData.variant as unknown as VirtualMachine,
        )
      }
      default: {
        this.logger.warn(
          `getImage extract variant for provider ${provider} is not implemented.`,
        )
        return {}
      }
    }
  }

  async findGcpBootDisk(
    orgId: number,
    integrationId: number,
    attachedDisk: IAttachedDisk,
    ceInstanceName: string,
  ): Promise<ResourceData> {
    const allVolumes = await this.prisma.withExtension().resourceData.findMany({
      where: {
        isDeleted: false,
        name: attachedDisk?.source?.split('/')?.slice(-1)?.[0],
        jobInfo: {
          resourceType: {
            name: ResourceTypeEnum.CE_VOLUME,
          },
          integration: {
            id: integrationId,
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
      },
    })
    const filteredVolumes = GcpUtils.filterResourceByUsers(
      allVolumes,
      ceInstanceName,
      'instances',
    )
    return filteredVolumes?.[0]
  }
}
