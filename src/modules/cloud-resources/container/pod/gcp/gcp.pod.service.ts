import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { PrismaService } from '../../../../prisma/prisma.service'
import { Prisma, ResourceData, ResourceDataState } from '@prisma/client'
import { K8sPrismaService } from '@modules/prisma/k8s.prisma.service'
import { K8sNamespace, K8sNode, K8sPod } from 'prisma/generated/k8s-client'

@Injectable()
export class GcpContainerPodService
  implements CloudApiMethodsInterface<Array<any>>
{
  private logger = new Logger(this.constructor.name)
  constructor(
    private readonly prismaService: PrismaService,
    private readonly k8sPrismaService: K8sPrismaService,
  ) {}

  async fetchAll(clusterId: number): Promise<Array<any>> {
    this.logger.debug(`fetchAll ~ clusterId: ${clusterId}`)
    try {
      const pods = await this.k8sPrismaService.k8sPod.findMany({
        where: {
          k8sCluster: {
            cloudverseId: clusterId,
          },
        },
        include: {
          k8sNamespace: true,
          k8sNode: true,
        },
      })
      this.logger.debug(
        `fetchAll ~ pods: ${JSON.stringify(
          pods.map((p) => p.name),
          null,
          2,
        )}`,
      )
      return pods ?? []
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.GCP_FAIL_TO_SYNC_K8S_NAMESPACE,
      )
    }
  }

  async fetchPod(resourceData: Array<ResourceData>) {
    const listResourceDataIds = resourceData.map((resource) => resource.id)
    const listContainer = await this.prismaService.container.findMany({
      where: {
        resourceDataId: { in: listResourceDataIds },
        isDeleted: false,
      },
      select: {
        id: true,
        name: true,
        namespace: true,
        containerNode: true,
        variant: true,
        resourceData: {
          select: { id: true, cloudId: true },
        },
      },
    })

    // For mapping pod to node
    const listNode =
      listContainer.map((item) => [...item.containerNode]).flat(1) || []
    const nodeIdMapping = {}
    // Because pod only have node name, we need to map node name with cluster id to avoid duplicate node name in different cluster
    for (const node of listNode) {
      nodeIdMapping[`${node.containerId}-${node.name}`] = node.id
    }

    // For mapping namespace to pod
    const listNamespace =
      listContainer.map((item) => [...item.namespace]).flat(1) || []

    const namespaceIdMapping = {}
    // Because pod only have namespace name, we need to map namespace name with cluster id to avoid duplicate namespace name in different cluster
    for (const namespace of listNamespace) {
      namespaceIdMapping[`${namespace.containerId}-${namespace.name}`] =
        namespace.id
    }
    const dataToSaveToDB = []
    for (const container of listContainer) {
      const pods: Array<
        K8sPod & {
          k8sNamespace: K8sNamespace
          k8sNode: K8sNode
        }
      > = await this.fetchAll(container.resourceData.id)

      const res = pods.map((pod) => {
        const data: Prisma.ContainerPodUncheckedCreateInput = {
          name: pod.name,
          cloudId: pod.uid,
          containerId: container.id,
          resourceCreatedTime: new Date(pod.creationTimestamp),
          resourceState: ResourceDataState[pod.status.toUpperCase()],
          containerNodeId: nodeIdMapping[`${container.id}-${pod.k8sNode.name}`],
          containerNamespaceId:
            namespaceIdMapping[`${container.id}-${pod.k8sNamespace.name}`],
          isScheduled: pod.podScheduled,
        }
        return data
      })
      dataToSaveToDB.push(...res)
    }
    // }
    return dataToSaveToDB
  }
}
