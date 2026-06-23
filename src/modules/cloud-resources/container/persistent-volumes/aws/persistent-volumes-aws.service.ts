import { KubeCli } from '../../cli/kube.cli'
import { Cluster } from '@kubernetes/client-node'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Integration, Prisma } from '@prisma/client'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { ResourceData, ResourceDataState } from '@prisma/client'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import BuildMappingKeyUtil from '@utils/build-mapping-key.util'
@Injectable()
export class AwsPersistentVolumesService {
  constructor(private readonly prismaService: PrismaService) {}
  protected logger = new Logger(this.constructor.name)

  async fetchAllPersistentVolumes(
    containerId: number,
    clusterName: string,
    region: string,
    cluster: Cluster,
    resourceDataNameMapping,
    resourceType,
  ): Promise<any[]> {
    try {
      const kubeCli = new KubeCli(cluster)
      kubeCli.initAwsKubecli(region, clusterName)
      const coreV1Api = kubeCli.getCoreV1Api()
      const pvListFromCli = await coreV1Api.listPersistentVolume()

      //early return empty array if no persistent volume found
      if (!pvListFromCli?.body?.items?.length) {
        return []
      }
      const listPersistentVolume = pvListFromCli.body.items.map((pv) => {
        return {
          containerId,
          cloudId:
            resourceDataNameMapping[pv.spec?.awsElasticBlockStore.volumeID]
              ?.cloudId,
          name: pv.metadata?.name,
          capacity: pv.spec?.capacity?.storage,
          storageClass: pv.spec?.storageClassName,
          accessModes: pv.spec?.accessModes
            ? JSON.stringify(pv.spec?.accessModes)
            : null,
          reclaimPolicy: pv.spec?.persistentVolumeReclaimPolicy,
          resourceState:
            pv.status?.phase === 'Bound'
              ? ResourceDataState.BOUND
              : ResourceDataState.UNBOUND,
          resourceCreatedTime: pv.metadata?.creationTimestamp,
          variant: pv,
          resourceDataId:
            resourceDataNameMapping[pv.spec?.awsElasticBlockStore.volumeID]?.id,
          resourceTypeId: resourceType.id,
          // labels: pv.metadata?.labels,
        }
      })

      return listPersistentVolume
    } catch (e) {
      this.logger.error(e)
      throw new BadRequestException(e, ErrorMessage.AWS_FAIL_TO_SYNC_K8S_PV)
    }
  }

  async fetchPersistentVolumes(
    integration: Integration,
    resourceData: Array<ResourceData>,
  ) {
    const resourceDataIds = resourceData.map((item) => item.id)

    const containers = await this.prismaService.container.findMany({
      where: { isDeleted: false, resourceDataId: { in: resourceDataIds } },
      select: {
        id: true,
        name: true,
        variant: true,
        resourceData: {
          select: {
            regionId: true,
          },
        },
      },
    })
    // Fetch all persistent volumes from GCP by containerCluster
    const dataToSaveToDB = []
    const resourceDataPersistentVolumes = await this.prismaService
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
            resourceType: { name: ResourceTypeEnum.CE_VOLUME },
          },
        },
        select: {
          id: true,
          jobInfo: true,
          variant: true,
          cloudId: true,
          name: true,
          isDeleted: true,
          accruedCost: true,
        },
      })

    const resourceType = await this.prismaService.resourceType.findFirst({
      where: {
        name: ResourceTypeEnum.CE_VOLUME,
      },
    })

    //Mapping by cloudId in ResourceData with AWS
    const resourceDataNameMapping = resourceDataPersistentVolumes.reduce(
      (acc, value) => ({ ...acc, [value.cloudId]: value }),
      {},
    )
    for (const container of containers) {
      const { id, name, variant } = container

      const region = container.resourceData.regionId
      const cluster = {
        name: (variant as any)?.arn, //arn
        server: (variant as any)?.endpoint, //endpoint
        skipTLSVerify: false,
        caData: (variant as any)?.certificateAuthority.data,
      }
      const listPersistentVolume = await this.fetchAllPersistentVolumes(
        id,
        name,
        region,
        cluster,
        resourceDataNameMapping,
        resourceType,
      )
      dataToSaveToDB.push(...listPersistentVolume)
    }
    return dataToSaveToDB
  }

  async fetchAllPersistentVolumesClaim(
    containerId: number,
    clusterName: string,
    region: string,
    cluster: Cluster,
    podNameMapping,
    persistentVolumesMapping,
    namespaceMapping,
  ): Promise<Prisma.ContainerPersistentVolumeClaimUncheckedCreateInput[]> {
    try {
      const kubeCli = new KubeCli(cluster)
      kubeCli.initAwsKubecli(region, clusterName)
      const coreV1Api = kubeCli.getCoreV1Api()
      const pvcListFromCli =
        await coreV1Api.listPersistentVolumeClaimForAllNamespaces()
      //early return empty array if no persistent volume claim found
      if (!pvcListFromCli?.body?.items?.length) {
        return []
      }

      const podListFromCli = await coreV1Api.listPodForAllNamespaces()

      const persistentVolumeClaimMappingToListPod = {}

      //loop through the pod list and get the persistent volume claim name
      for (const pod of podListFromCli.body.items) {
        for (const volume of pod.spec.volumes) {
          if (volume.persistentVolumeClaim) {
            if (
              persistentVolumeClaimMappingToListPod[
                volume.persistentVolumeClaim.claimName
              ]?.length
            ) {
              persistentVolumeClaimMappingToListPod[
                volume.persistentVolumeClaim.claimName
              ].push({
                name: pod.metadata.name,
                namespace: pod.metadata.namespace,
                uid: pod.metadata.uid,
              })
            } else {
              persistentVolumeClaimMappingToListPod[
                volume.persistentVolumeClaim.claimName
              ] = [
                {
                  name: pod.metadata.name,
                  namespace: pod.metadata.namespace,
                  uid: pod.metadata.uid,
                },
              ]
            }
          }
        }
      }

      const listPersistentVolumeClaim = pvcListFromCli.body.items.map((pvc) => {
        const podList =
          persistentVolumeClaimMappingToListPod[pvc.metadata?.name]
        const containerPod = { connect: [] }
        if (podList) {
          for (const pod of podList) {
            const mappingKey = BuildMappingKeyUtil.buildMappingKeyWith2Value(
              pod.name,
              pod.uid,
            )
            if (podNameMapping[mappingKey]) {
              containerPod.connect.push({
                id: podNameMapping[mappingKey].id,
              })
            }
          }
        }
        const dataToSaveDb: Prisma.ContainerPersistentVolumeClaimUncheckedCreateInput =
          {
            containerId,
            containerNamespaceId: namespaceMapping[pvc.metadata?.namespace]?.id,
            containerPod,
            cloudId: pvc.metadata?.uid,
            persistentVolumesId:
              persistentVolumesMapping[pvc.spec?.volumeName].id,
            name: pvc.metadata?.name,
            capacity: pvc.status?.capacity?.storage,
            storageClass: pvc.spec?.storageClassName,
            accessModes: pvc.spec?.accessModes
              ? JSON.stringify(pvc.spec?.accessModes)
              : null,
            reclaimPolicy:
              persistentVolumesMapping[pvc.spec?.volumeName].reclaimPolicy,
            resourceState:
              pvc.status?.phase === 'Bound'
                ? ResourceDataState.BOUND
                : ResourceDataState.UNBOUND,
            resourceCreatedTime: pvc.metadata?.creationTimestamp,
            variant: pvc as any,
            // labels: pvc.metadata?.labels,
          }

        return dataToSaveDb
      })

      return listPersistentVolumeClaim
    } catch (e) {
      this.logger.error(e)
      throw new BadRequestException(e, ErrorMessage.AWS_FAIL_TO_SYNC_K8S_PVC)
    }
  }

  async fetchPersistentVolumesClaim(
    integration: Integration,
    resourceData: Array<ResourceData>,
  ): Promise<Prisma.ContainerPersistentVolumeClaimUncheckedCreateInput[]> {
    const resourceDataIds = resourceData.map((item) => item.id)

    const containers = await this.prismaService.container.findMany({
      where: { isDeleted: false, resourceDataId: { in: resourceDataIds } },
      select: {
        id: true,
        name: true,
        variant: true,
        resourceData: {
          select: {
            regionId: true,
          },
        },
      },
    })

    const containerIds = containers.map((item) => item.id)
    // Fetch all persistent volumes claim from AWS by containerCluster

    const containerNamespace =
      await this.prismaService.containerNamespace.findMany({
        where: {
          isDeleted: false,
          containerId: { in: containerIds },
        },
        select: {
          id: true,
          name: true,
          cloudId: true,
          containerId: true,
        },
      })

    const namespaceMapping = containerNamespace.reduce(
      (acc, value) => ({ ...acc, [value.name]: value }),
      {},
    )

    const persistentVolumes =
      await this.prismaService.containerPersistentVolume.findMany({
        where: {
          isDeleted: false,
          containerId: { in: containerIds },
        },
        select: {
          id: true,
          name: true,
          cloudId: true,
          containerId: true,
          reclaimPolicy: true,
        },
      })

    const persistentVolumesMapping = persistentVolumes.reduce(
      (acc, value) => ({ ...acc, [value.name]: value }),
      {},
    )

    const pods = await this.prismaService.containerPod.findMany({
      where: {
        isDeleted: false,
        containerId: { in: containerIds },
      },
      select: {
        id: true,
        name: true,
        cloudId: true,
        containerId: true,
        containerNodeId: true,
        containerNamespaceId: true,
      },
    })

    const podNameMapping = pods.reduce(
      (acc, value) => ({
        ...acc,
        [BuildMappingKeyUtil.buildMappingKeyWith2Value(
          value.name,
          value.cloudId,
        )]: value,
      }),
      {},
    )

    const dataToSaveToDB = []

    for (const container of containers) {
      const { id, name, variant } = container

      const region = container.resourceData.regionId
      const cluster = {
        name: (variant as any)?.arn, //arn
        server: (variant as any)?.endpoint, //endpoint
        skipTLSVerify: false,
        caData: (variant as any)?.certificateAuthority.data,
      }
      const listPersistentVolumeClaim =
        await this.fetchAllPersistentVolumesClaim(
          id,
          name,
          region,
          cluster,
          podNameMapping,
          persistentVolumesMapping,
          namespaceMapping,
        )
      dataToSaveToDB.push(...listPersistentVolumeClaim)
    }
    return dataToSaveToDB
  }
}
