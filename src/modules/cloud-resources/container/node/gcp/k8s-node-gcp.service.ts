import { Injectable, Logger } from '@nestjs/common'
import GcpUtils from '@utils/gcp.utils'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'

@Injectable()
export class GcpK8sNodeService {
  constructor(private readonly prisma: PrismaService) {}
  protected logger = new Logger(this.constructor.name)

  async syncData(integration: Integration, resourceDataIds: number[]) {
    const resourceType = await this.prisma.resourceType.findMany({
      where: {
        name: {
          in: [
            ResourceTypeEnum.CE_INSTANCE,
            ResourceTypeEnum.CE_SPOT_INSTANCE,
            ResourceTypeEnum.CE_RESERVED_INSTANCE,
          ],
        },
      },
    })
    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
            resourceType: { name: ResourceTypeEnum.CE_INSTANCE },
            isDeleted: false,
          },
          isDeleted: false,
        },
        select: {
          jobInfo: true,
          variant: true,
          cloudId: true,
          name: true,
          isDeleted: true,
          accruedCost: true,
        },
      })

    const containers = await this.prisma.container.findMany({
      where: { resourceDataId: { in: resourceDataIds } },
      select: { id: true, name: true, containerNode: true },
    })

    const containerNameMapId = containers.reduce(
      (a, v) => ({ ...a, [v.name]: v.id }),
      {},
    )

    const resourceTypeNameMapId = resourceType.reduce(
      (a, v) => ({ ...a, [v.name]: v.id }),
      {},
    )

    const nodeList = resourceData
      .map((item) => {
        const variant: any = item.variant
        const cluster = variant?.metadata?.items?.find(
          (item) => item.key === 'cluster-name',
        )
        let resourceTypeId = resourceTypeNameMapId[ResourceTypeEnum.CE_INSTANCE]

        // Check reversation node
        if (variant?.reservationAffinity) {
          resourceTypeId =
            resourceTypeNameMapId[ResourceTypeEnum.CE_RESERVED_INSTANCE]
        }

        // Check spot node
        if (variant?.scheduling?.provisioningModel === 'SPOT') {
          resourceTypeId =
            resourceTypeNameMapId[ResourceTypeEnum.CE_SPOT_INSTANCE]
        }

        return {
          containerId: containerNameMapId[cluster?.value],
          variant: variant,
          cloudId: item.cloudId,
          name: item.name,
          isDeleted: item.isDeleted,
          accruedCost: item.accruedCost,
          resourceTypeId,
          instanceType:
            GcpUtils.getCeMachineTypeName(variant.machineType) || undefined,
        }
      })
      .filter((item) => item.containerId)

    const containerNodes =
      containers.map((item) => [...item.containerNode]).flat(1) || []

    const dbContainerNodeIds = containerNodes.map((item) => item.cloudId)
    const cloudContainerNodeIds = nodeList.map((item) => item.cloudId)

    const newContainerNodes = nodeList.filter(
      (item) => !dbContainerNodeIds.includes(item.cloudId),
    )

    const deleteContainerNodes = containerNodes.filter(
      (item) => !cloudContainerNodeIds.includes(item.cloudId),
    )

    const updateContainerNodes = containerNodes
      .filter((item) => cloudContainerNodeIds.includes(item.cloudId))
      .map((item) => ({
        ...item,
        ...nodeList.find((i) => i.cloudId === item.cloudId),
      }))

    for (const item of deleteContainerNodes) {
      await this.prisma.containerNode.update({
        data: { isDeleted: { set: true } },
        where: { id: item.id },
      })
    }

    for (const item of updateContainerNodes) {
      await this.prisma.containerNode.update({
        data: item,
        where: { id: item.id },
      })
    }

    if (newContainerNodes && newContainerNodes.length) {
      await this.prisma.containerNode.createMany({ data: newContainerNodes })
    }
  }
}
