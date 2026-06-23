import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { PrismaService } from '../../../../prisma/prisma.service'
import { Prisma, ResourceDataState, ResourceData } from '@prisma/client'
import { K8sPrismaService } from '@modules/prisma/k8s.prisma.service'
import { K8sNamespace } from 'prisma/generated/k8s-client'

@Injectable()
export class AWSContainerNamespaceService
  implements CloudApiMethodsInterface<Array<any>>
{
  private logger = new Logger(AWSContainerNamespaceService.name)
  constructor(
    private readonly prismaService: PrismaService,
    private readonly k8sPrismaService: K8sPrismaService,
  ) {}

  async fetchAll(clusterId: number): Promise<Array<any>> {
    this.logger.debug(`fetchAll -> clusterId: ${clusterId}`)
    try {
      const namespaces = await this.k8sPrismaService.k8sNamespace.findMany({
        where: {
          k8sCluster: {
            cloudverseId: clusterId,
          },
          isDeleted: false,
        },
        include: {
          k8sCluster: true,
        },
      })

      this.logger.debug(
        `fetchAll -> namespaces: ${JSON.stringify(
          namespaces.map((n) => n.name),
        )}`,
      )
      return namespaces || []
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AWS_FAIL_TO_SYNC_K8S_NAMESPACE,
      )
    }
  }

  async fetchNamespace(resourceData: Array<ResourceData>) {
    const listContainerIds = resourceData.map((resource) => resource.id)
    const listContainer = await this.prismaService.container.findMany({
      where: {
        resourceDataId: {
          in: listContainerIds,
        },
        isDeleted: false,
      },
      select: {
        variant: true,
        id: true,
        resourceData: { select: { id: true, regionId: true } },
      },
    })
    const listNamespace = []
    for (const container of listContainer) {
      const namespaces: K8sNamespace[] = await this.fetchAll(
        container.resourceData.id,
      )

      const res = namespaces.map((ns) => {
        const data: Prisma.ContainerNamespaceUncheckedCreateInput = {
          name: ns.name,
          cloudId: ns.uid,
          containerId: container.id,
          resourceState: ns.statusPhase
            ? ResourceDataState[ns.statusPhase.toUpperCase()]
            : ResourceDataState.UNKNOWN,
          resourceCreatedTime: new Date(ns.creationTimestamp),
        }
        return data
      })
      listNamespace.push(...res)
    }

    return listNamespace
  }
}
