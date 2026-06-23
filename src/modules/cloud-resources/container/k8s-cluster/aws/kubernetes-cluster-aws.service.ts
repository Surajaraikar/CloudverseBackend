import { Instance, InstanceLifecycleType } from '@aws-sdk/client-ec2'
import {
  Cluster,
  DescribeClusterCommand,
  DescribeClusterCommandInput,
  EKSClient,
  ListClustersCommand,
  ListClustersCommandInput,
} from '@aws-sdk/client-eks'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsRegions } from '@common/constants/region.constant'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import { SecurityService } from '@modules/security/security.service'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import {
  CloudProvider,
  Integration,
  Prisma,
  ResourceData,
} from '@prisma/client'

@Injectable()
export class AWSKubernetesClusterService
  implements CloudApiMethodsInterface<any>
{
  private logger = new Logger(AWSKubernetesClusterService.name)
  constructor(
    private readonly securityService: SecurityService,
    private readonly prisma: PrismaService,
  ) {}

  async fetchAll(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCreateInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as any,
      )
      const resources: ResourceDataCreateInterface[] = []
      for (const region of AwsRegions) {
        try {
          const clustersName = await this.listClusters(
            decryptedCredentials,
            region,
          )
          for (const clusterName of clustersName) {
            // Get detail of cluster
            const cluster = await this.describeCluster(
              decryptedCredentials,
              clusterName,
              region,
            )

            resources.push({
              // The ID of your local Amazon EKS cluster on an Amazon Web Services
              // Outpost. This property isn't available for an Amazon EKS cluster
              // on the Amazon Web Services cloud.
              id: undefined,
              name: cluster.name,
              cloudId: cluster.arn,
              variant: cluster,
              regionId: region,
              resourceCreatedTime: cluster.createdAt,
              resourceState: ResourceDataState[cluster.status],
              jobInfoId,
            })
          }
        } catch (e) {
          this.logger.error(
            `[${integration.id}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
      }
      return resources
    } catch (e) {
      Logger.error(
        `Cannot fetch AWS Kubernetes Cluster, Integration ID: ${integration.id}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.AWS_FAIL_TO_SYNC_KUBERNETES_CLUSTER,
      )
    }
  }

  // TODO: add documentation
  async fetchNodes(
    integration: Integration,
    resourceData: Array<ResourceData>,
  ) {
    for (const resourceClusters of resourceData) {
      const clusterName = resourceClusters.name
      const container = await this.prisma.container.findFirst({
        where: {
          resourceDataId: resourceClusters.id,
          isDeleted: false,
        },
      })
      const nodes = await this.listEC2NodesByCluster(
        integration.id,
        clusterName,
      )
      for (const node of nodes) {
        const nodeType = await this.getClusterNodeType(node)
        // ? AWS use the PrivateDnsName as the name of the node
        const nodeName = node.variant['PrivateDnsName'] || node.name
        const data: Prisma.ContainerNodeUncheckedCreateInput = {
          name: nodeName,
          cloudId: node.cloudId,
          containerId: container.id,
          variant: node.variant,
          accruedCost: node.accruedCost,
          isDeleted: node.isDeleted,
          resourceTypeId: nodeType.id,
          instanceType: node.variant['InstanceType'],
        }
        await this.prisma.containerNode.upsert({
          where: {
            cloudId_containerId_name_isDeleted: {
              cloudId: node.cloudId,
              containerId: container.id,
              name: nodeName,
              isDeleted: node.isDeleted,
            },
          },
          create: data,
          update: {
            variant: node.variant,
            accruedCost: node.accruedCost,
            isDeleted: node.isDeleted,
          },
        })

        // Delete nodes that are not in the list
        await this.prisma.containerNode.updateMany({
          where: {
            containerId: container.id,
            name: {
              notIn: nodes
                .map((node) => node?.variant['PrivateDnsName'])
                .filter((i) => i),
            },
          },
          data: {
            isDeleted: true,
          },
        })
      }
    }
  }

  private async listClusters(
    credentials: any,
    region: string,
  ): Promise<string[]> {
    const client = new EKSClient({ region, credentials })
    const params: ListClustersCommandInput = {}
    const command = new ListClustersCommand(params)

    try {
      const data = await client.send(command)
      return data.clusters
    } catch (error) {
      Logger.error(`Cannot list AWS Kubernetes Cluster, region ID: ${region}`)
      throw new BadRequestException(
        error,
        ErrorMessage.AWS_FAIL_TO_SYNC_KUBERNETES_CLUSTER,
      )
    }
  }

  private async describeCluster(
    credentials: any,
    clusterName: string,
    region: string,
  ): Promise<Cluster> {
    const client = new EKSClient({ region, credentials })
    const params: DescribeClusterCommandInput = {
      name: clusterName,
    }
    const command = new DescribeClusterCommand(params)

    try {
      const data = await client.send(command)
      return data.cluster
    } catch (error) {
      /** error handling */
      Logger.error(
        `Cannot describe AWS Kubernetes Cluster, region ID: ${region}, clusterName: ${clusterName}`,
      )
      throw new BadRequestException(
        error,
        ErrorMessage.AWS_FAIL_TO_SYNC_KUBERNETES_CLUSTER,
      )
    }
  }

  /**
   * It returns a list of all the EC2 nodes in a given cluster
   * With condition base on the tag eks:cluster-name
   * When the cluster is created, the tag eks:cluster-name is added to the EC2 nodes.
   * @param {number} integrationId - The ID of the integration that you want to query.
   * @param {string} clusterName - The name of the EKS cluster
   * @returns An array of ResourceData objects (type CE Instances)
   */
  private async listEC2NodesByCluster(
    integrationId: number,
    clusterName: string,
  ): Promise<Array<ResourceData>> {
    return this.prisma.withExtension().resourceData.findMany({
      where: {
        jobInfo: {
          integration: {
            id: integrationId,
            isDeleted: false,
            provider: CloudProvider.AWS,
          },
          isDeleted: false,
        },
        isDeleted: false,
        tagMapping: {
          some: {
            tag: {
              key: 'eks:cluster-name',
              value: clusterName,
            },
          },
        },
      },
    })
  }

  private async getClusterNodeType(
    node: ResourceData,
  ): Promise<{ id: number }> {
    const instanceInCloud = node.variant as Instance
    let nameResourceType = ResourceTypeEnum.CE_INSTANCE
    if (instanceInCloud.InstanceLifecycle === InstanceLifecycleType.spot) {
      nameResourceType = ResourceTypeEnum.CE_SPOT_INSTANCE
    }
    return this.prisma.resourceType.findFirst({
      where: {
        name: nameResourceType,
      },
      select: {
        id: true,
      },
    })
  }
}
