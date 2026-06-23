import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { AzureCeVolumeService } from './azure/azure.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { DescribeInstancesResponseBodyInstancesInstance } from '@alicloud/ecs20140526'
import {
  InstanceAttachDiskInterface,
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { GcpCeVolumeService } from './gcp/gcp.service'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsCeVolumeService } from './aws/aws.service'
import { DoCeVolumeService } from './do/do.service'
import AwsCeVolumeTransform from '@common/transforms/aws/ce-volume.transform'
import DoCeVolumeTransform from '@common/transforms/do/ce-volume.transform'
import { Integration } from '@prisma/client'
import GcpCeVolumesTransform from '@common/transforms/gcp/ce-volume.transform'
import AzureCeVolumeTransform from '@common/transforms/azure/ce-volume.transform'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import GcpCeVolumeDisplayTransform from '@common/transforms/gcp/ce-volume.display.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { VirtualMachine } from '@azure/arm-compute'
import AzureCeVolumeDisplayTransform from '@common/transforms/azure/ce-volume.display.transform'
import { DoCeInstanceInterface } from '@common/interfaces/do'
import DoCeVolumeDisplayTransform from '@common/transforms/do/ce-volume.display.transform'
import AwsCeVolumeDisplayTransform from '@common/transforms/aws/ce-volume.display.transform'
import { Instance, Volume } from '@aws-sdk/client-ec2'
import { google } from '@google-cloud/compute/build/protos/protos'
import {
  AlcCeAttachVolumeDisplayTransform,
  AwsCeAttachVolumeDisplayTransform,
  AzureCeAttachVolumeDisplayTransform,
  DoCeAttachVolumeDisplayTransform,
  GcpCeAttachVolumeDisplayTransform,
  HuaweiCeAttachVolumeDisplayTransform,
  TccCeAttachVolumeDisplayTransform,
} from '@common/transforms/asset-details/attach/ce-attach-volume.display.transform'
import { AlcCeVolumeService } from './alc/alc.service'
import AlcCeVolumeTransform from '@common/transforms/alc/ce-volume.transform'
import { HuaweiCeVolumeService } from './huawei/huawei.service'
import HuaweiCeVolumeTransform from '@common/transforms/huawei/ce-volume.transform'
import { TccCeVolumeService } from './tcc/tcc.service'
import TccCeVolumeTransform from '@common/transforms/tcc/ce-volume.transform'
import { TccCeInstanceInterface } from '@common/interfaces/tencent/tcc-ce-instance.interface'
import IInstance = google.cloud.compute.v1.IInstance

@Injectable()
export class VolumesService implements CloudResourceInterface {
  constructor(
    private awsCeVolumeService: AwsCeVolumeService,
    private doCeVolumeService: DoCeVolumeService,
    private gcpCeVolumeService: GcpCeVolumeService,
    private readonly azureCeVolumeService: AzureCeVolumeService,
    private readonly alcCeVolumeService: AlcCeVolumeService,
    private readonly huaweiCeVolumeService: HuaweiCeVolumeService,
    private readonly tccCeVolumeService: TccCeVolumeService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(VolumesService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsVolumes = await this.awsCeVolumeService.fetchAll(integration)
        const awsTransformVolumes = awsVolumes?.cloudData?.map((volume) => ({
          ...AwsCeVolumeTransform(volume),
          jobInfoId,
        }))

        return {
          cloudData: awsTransformVolumes,
          regions: awsVolumes.regions,
          syncStatus: awsVolumes.syncStatus,
        }
      }

      case CloudProvider.DO: {
        const doVolumes = await this.doCeVolumeService.fetchAll(integration)
        return doVolumes.map((volume) => ({
          ...DoCeVolumeTransform(volume),
          jobInfoId,
        }))
      }

      case CloudProvider.GCP: {
        const gcpVolumes = await this.gcpCeVolumeService.fetchAll(integration)
        return gcpVolumes.map((volume) => ({
          ...GcpCeVolumesTransform(volume),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azVolumes = await this.azureCeVolumeService.fetchAll(integration)
        return azVolumes.map((volume) => ({
          ...AzureCeVolumeTransform(volume),
          jobInfoId,
        }))
      }

      case CloudProvider.HUAWEI: {
        const huaweiVolumes = await this.huaweiCeVolumeService.fetchAll(
          integration,
        )
        return huaweiVolumes.map((volume) => ({
          ...HuaweiCeVolumeTransform(volume),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcVolumes = await this.alcCeVolumeService.fetchAll(integration)
        return alcVolumes.map((volume) => ({
          ...AlcCeVolumeTransform(volume),
          jobInfoId,
        }))
      }

      case CloudProvider.TCC: {
        const tccVolumes = await this.tccCeVolumeService.fetchAll(integration)
        return tccVolumes.map((volume) => ({
          ...TccCeVolumeTransform(volume),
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
        return await this.listGCP(
          orgId,
          integrationId,
          resourceData?.variant as any as IInstance,
        )
      case CloudProvider.AZURE:
        return await this.listAzure(
          orgId,
          integrationId,
          resourceData.variant as any as VirtualMachine,
        )
      case CloudProvider.DO:
        return await this.listDO(
          orgId,
          resourceData.variant as any as DoCeInstanceInterface,
        )
      case CloudProvider.TCC: {
        return await this.listTcc(
          orgId,
          resourceData.variant as unknown as TccCeInstanceInterface,
        )
      }
      case CloudProvider.HUAWEI:
        return await this.listHuawei(orgId, resourceData.variant)
      case CloudProvider.ALC: {
        return await this.listAlc(
          orgId,
          integrationId,
          resourceData.variant as unknown as any,
        )
      }
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  private async listAWS(
    orgId: number,
    integrationId: number,
    instance: Instance,
  ) {
    const { BlockDeviceMappings } = instance
    const attachVolumes = BlockDeviceMappings?.filter(
      (i) => i?.Ebs?.VolumeId,
    )?.map((i) => ({ volumeId: i?.Ebs?.VolumeId, deviceName: i.DeviceName }))
    try {
      const volumes = await this.prisma.withExtension().resourceData.findMany({
        where: {
          isDeleted: false,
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
          cloudId: {
            in: attachVolumes?.map((attachV) => attachV?.volumeId) || [],
          },
        },
      })

      return volumes.map((i) => {
        const deviceName = attachVolumes?.find(
          (a) => a.volumeId == i.cloudId,
        )?.deviceName
        return AwsCeAttachVolumeDisplayTransform(
          i.id,
          deviceName,
          i.variant as Volume,
        )
      })
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async listGCP(
    orgId: number,
    integrationId: number,
    instance: IInstance,
  ) {
    const attachedVolumes = instance.disks

    const dbVolumes = await this.prisma.withExtension().resourceData.findMany({
      where: {
        isDeleted: false,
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

    const allResourcesObj = {}
    for (const volume of dbVolumes) {
      const key = `${volume.zoneId}-${volume.name}`
      allResourcesObj[key] = volume
    }

    return attachedVolumes.map((volume) => {
      let id: number
      try {
        const zone = volume.source.match('zones/(.*?)/disks')?.[1]
        const name = volume.source.split('/').slice(-1)[0]
        id = allResourcesObj[`${zone}-${name}`].id
      } catch (e) {
        this.logger.error(`Can't get id of attached volume, ${e}`)
      }
      return {
        id,
        ...GcpCeAttachVolumeDisplayTransform(volume as any),
      }
    })
  }

  private async listAzure(
    orgId: number,
    integrationId: number,
    ceInstance: VirtualMachine,
  ) {
    if (!ceInstance?.storageProfile) {
      return []
    }

    const { osDisk, dataDisks } = ceInstance.storageProfile
    const diskIds: string[] = dataDisks.map((d) => d.managedDisk.id)
    diskIds.push(osDisk.managedDisk.id)

    const rootDisk = {
      ...osDisk,
      bootable: true,
    }

    const disks = dataDisks.map((disk) => ({
      ...disk,
      bootable: false,
      index: disk.lun,
    }))

    const dbVolumes = await this.prisma.withExtension().resourceData.findMany({
      where: {
        isDeleted: false,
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
        cloudId: {
          in: diskIds,
          mode: 'insensitive',
        },
      },
    })

    const dbVolumesObj = {}
    for (const volume of dbVolumes) {
      dbVolumesObj[volume.cloudId.toLowerCase()] = volume.id
    }

    return [rootDisk, ...disks].map((volume) => {
      const id = dbVolumesObj[volume.managedDisk.id.toLowerCase()]
      return AzureCeAttachVolumeDisplayTransform(id, volume as any)
    })
  }

  async extractVariant(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider

    switch (provider) {
      case CloudProvider.AWS: {
        return AwsCeVolumeDisplayTransform(resourceData.variant as Volume)
      }

      case CloudProvider.GCP: {
        return await GcpCeVolumeDisplayTransform(resourceData.variant as any)
      }

      case CloudProvider.AZURE: {
        return await AzureCeVolumeDisplayTransform(resourceData.variant as any)
      }

      case CloudProvider.DO: {
        return DoCeVolumeDisplayTransform(resourceData.variant as any)
      }
      default: {
        this.logger.warn(
          `Extract variant for provider ${provider} is not implemented.`,
        )
        return {}
      }
    }
  }

  private async listHuawei(orgId: number, instance: any) {
    const volumeList = instance?.['os-extended-volumes:volumes_attached'] || []

    const volumeIds = volumeList.map((volume) => volume.id)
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
            in: volumeIds,
          },
        },
      })
    return prismaVolumes.map((volume) =>
      HuaweiCeAttachVolumeDisplayTransform(volume.variant as any),
    )
  }

  private async listDO(orgId: number, instance: DoCeInstanceInterface) {
    const volumeIdsList = instance?.volume_ids || []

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
            in: volumeIdsList,
          },
        },
      })
    return prismaVolumes.map((volume) =>
      DoCeAttachVolumeDisplayTransform(volume.variant as any),
    )
  }

  /**
   * Create list of attached disks
   * @param orgId organization ID
   * @param instance CeInstance data
   */
  private async listTcc(
    orgId: number,
    instance: TccCeInstanceInterface,
  ): Promise<InstanceAttachDiskInterface[]> {
    const volumeIdsList: string[] = [instance.SystemDisk.DiskId].concat(
      instance.DataDisks.map((disk) => disk.DiskId),
    )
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
            in: volumeIdsList,
          },
        },
      })
    return prismaVolumes.map((volume) =>
      TccCeAttachVolumeDisplayTransform(volume.id, volume.variant as any),
    )
  }

  private async listAlc(
    orgId: number,
    integrationId: number,
    instance: DescribeInstancesResponseBodyInstancesInstance,
  ) {
    const instanceId = instance?.instanceId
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
            integrationId: integrationId,
            resourceType: {
              name: {
                equals: ResourceTypeEnum.CE_VOLUME,
              },
            },
          },
        },
      })

    const volumes = prismaVolumes.filter(
      (v: any) => v?.variant?.instanceId === instanceId,
    )
    return volumes.map((volume) =>
      AlcCeAttachVolumeDisplayTransform(volume.variant as any),
    )
  }
}
