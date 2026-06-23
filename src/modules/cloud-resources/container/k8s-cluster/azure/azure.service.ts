import { BadRequestException, Injectable } from '@nestjs/common'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { AzureUtils } from '../../../../../utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import {
  ContainerServiceClient,
  ManagedCluster,
} from '@azure/arm-containerservice'
import { PrismaService } from '../../../../prisma/prisma.service'
import { Prisma, ResourceData } from '@prisma/client'
import { AzureContainerNamespaceService } from '../../namespace/azure/azure.namespace.service'
import { AzureContainerPodService } from '../../pod/azure/azure.pod.service'
import { ResourceTypeEnum } from '../../../../../common/enums/resource-types.enum'

@Injectable()
export class AzureK8sClusterService
  implements CloudApiMethodsInterface<ManagedCluster>
{
  constructor(
    private readonly securityService: SecurityService,
    private readonly azureContainerNamespaceService: AzureContainerNamespaceService,
    private readonly azureContainerPodService: AzureContainerPodService,
    private readonly prisma: PrismaService,
  ) {}
  async fetchAll(integration: Integration): Promise<ManagedCluster[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const managedClusterClient = new ContainerServiceClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await managedClusterClient.managedClusters.list().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.AZURE_FAIL_TO_SYNC_AKS_CLUSTER,
      )
    }
  }

  async fetchNodes(
    integration: Integration,
    resourceData: Array<ResourceData>,
  ) {
    const listResourceDataIds = resourceData.map((resource) => resource.id)
    const listContainer = await this.prisma.container.findMany({
      where: {
        resourceDataId: {
          in: listResourceDataIds,
        },
        isDeleted: false,
      },
      include: {
        resourceData: {
          select: {
            cloudId: true,
          },
        },
      },
    })

    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    const managedClusterClient = new ContainerServiceClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      subscriptionId,
    )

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

    const resourceTypeNameMapId = resourceType.reduce(
      (a, v) => ({ ...a, [v.name]: v.id }),
      {},
    )
    for (const container of listContainer) {
      const cloudId = container.resourceData?.cloudId
      const resourceGroupsName = cloudId ? cloudId.split('/')[4] : ''
      const res =
        await managedClusterClient.managedClusters.beginRunCommandAndWait(
          resourceGroupsName,
          container.name,
          {
            command: 'kubectl get nodes -o json',
          },
        )
      const nodes = (JSON.parse(res.logs) as any).items || []
      const dataToSaveToDB = nodes.map((node) => {
        const type =
          node.metadata?.labels?.['kubernetes.azure.com/scalesetpriority']
        const data: Prisma.ContainerNodeUncheckedCreateInput = {
          name: node.metadata?.name,
          cloudId: this.getClusterIdFromNode(node),
          containerId: container.id,
          resourceTypeId:
            resourceTypeNameMapId[
              type === 'spot'
                ? ResourceTypeEnum.CE_SPOT_INSTANCE
                : ResourceTypeEnum.CE_INSTANCE
            ],
          variant: node,
          accruedCost: node.accruedCost,
          instanceType: node.labels['node.kubernetes.io/instance-type'],
        }
        return data
      })

      const nodesFromDB = await this.prisma.containerNode.findMany({
        where: {
          containerId: container.id,
          isDeleted: false,
        },
      })
      // Deleted nodes: nodes which are not in list of nodes from cloud but in db
      const deletedNodes = nodesFromDB.filter(
        (node) => !nodesFromDB.find((n) => n.cloudId === node.cloudId),
      )

      // New nodes: nodes which are in list of nodes from cloud but not in db
      const newNodes = dataToSaveToDB.filter(
        (node) => !nodesFromDB.find((n) => n.cloudId === node.cloudId),
      )

      // Update nodes: nodes which are in list of nodes from cloud and in db
      const updatedNodes = nodesFromDB.filter((node) =>
        dataToSaveToDB.find((n) => n.cloudId === node.cloudId),
      )

      // Delete nodes
      await this.prisma.containerNode.updateMany({
        where: {
          id: {
            in: deletedNodes.map((node) => node.id),
          },
        },
        data: {
          isDeleted: true,
        },
      })

      // Create new nodes
      await this.prisma.containerNode.createMany({
        data: newNodes,
      })

      // Update nodes
      const updateNodesMapping = {}
      for (const namespace of dataToSaveToDB) {
        updateNodesMapping[namespace.cloudId] = namespace
      }

      for (const node of updatedNodes) {
        this.prisma.containerNode
          .update({
            where: {
              id: node.id,
            },
            data: updateNodesMapping[node.cloudId],
          })
          .catch((e) => {
            console.log(e)
          })
      }
    }
  }

  // providerId: azure:///subscriptions/xxx/resourceGroups/xxx/providers/Microsoft.Compute/virtualMachines/xxx
  private getClusterIdFromNode(node: any) {
    const providerId = node.spec?.providerID
    if (providerId) {
      const split = providerId.split('///')
      if (split.length > 1) {
        const clusterId = split[1].split('/virtualMachines')[0]
        const res = `/${clusterId}`.toLowerCase()
        return res
      }
    }
    return node.metadata?.uid
  }
}
