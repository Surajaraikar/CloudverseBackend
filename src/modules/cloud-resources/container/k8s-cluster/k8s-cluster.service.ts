import { Cluster } from '@aws-sdk/client-eks'
import { ManagedCluster } from '@azure/arm-containerservice'
import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  DisplayNameClusterCardOverview,
  TitleClusterCardOverview,
} from '@common/enums/container.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { AssetDetailInterface } from '@common/interfaces/asset-detail.interface'
import {
  ContainerCreateInterface,
  ContainerCreateManyInput,
  K8sClusterInterface,
} from '@common/interfaces/container.interface'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import GcpK8sClusterTransform from '@common/transforms/gcp/k8s-cluster.transform'
import { K8sClusterDetail } from '@common/types/k8s-cluster-detail'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import * as gcp from '@google-cloud/container'
import { DescribeClusterResourceDataArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-cluster-resource-data.args'
import { DescribeClusterArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-cluster.args'
import { AWSKubernetesClusterService } from '@modules/cloud-resources/container/k8s-cluster/aws/kubernetes-cluster-aws.service'
import { ClusterResourceDataEntity } from '@modules/cloud-resources/container/k8s-cluster/entities/cluster-resource-data.entity'
import { OverviewNodesArgs } from '@modules/cloud-resources/container/k8s-cluster/entities/overview-nodes.args'
import { DataMappingService } from '@modules/data-mapping/data-mapping.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import {
  Container,
  ContainerType,
  Integration,
  Prisma,
  RecommendationState,
  ResourceData,
} from '@prisma/client'
import {
  ArrayUtils,
  Convert,
  IntegrationUtils,
  PrismaUtils,
  TokenUtil,
} from '@utils'
import _ from 'lodash'
import moment from 'moment/moment'
import AzureAksClusterTransform from '../../../../common/transforms/azure/aks-cluster.transform'
import { K8sNamespaceService } from '../namespace/k8s-namespace.service'
import { AverageMonthlyCostArgs } from '../node/args/average-monthly-cost.args'
import { GcpK8sNodeService } from '../node/gcp/k8s-node-gcp.service'
import { K8sPodService } from '../pod/k8s-pod.service'
import { AzureK8sClusterService } from './azure/azure.service'
import { ClusterCardOverviewEntity } from './entities/cluster-card-overview.entity'
import { InstallAgentCommand } from './entities/k8s-cluster-install-agent-command.entity'
import { K8sClusterEntity } from './entities/k8s-cluster.entity'
import { GcpK8sClusterService } from './gcp/k8s-cluster-gcp.service'
import fs from 'node:fs'
import { DescribeClusterCostArgs } from './args/describe-cluster-cost.args'
import { ClusterCostOverviewEntity } from './args/cluster-cost-overview.entity'
import { K8sNodeService } from '../node/k8s-node.service'
import { DescribeClustersUtilizationChartArgs } from './args/describe-clusters-utilization-chart.args'
import { K8sPrismaService } from '@modules/prisma/k8s.prisma.service'
import { CostTrendChartClustersQueryDto } from './args/cost-trend-chart-clusters.args'
import { TrendChartTypeEnum } from '@common/enums/trend-chart.enum'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { PersistentVolumesService } from '../persistent-volumes/persistent-volumes.service'

@Injectable()
export class K8sClusterService implements K8sClusterInterface<any> {
  private logger = new Logger(K8sClusterService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly k8sPrisma: K8sPrismaService,
    private readonly gcpK8sClusterService: GcpK8sClusterService,
    private readonly awsKubernetesClusterService: AWSKubernetesClusterService,
    private readonly azureK8sClusterService: AzureK8sClusterService,
    private readonly persistentVolumesService: PersistentVolumesService,
    private readonly gcpK8sNodeService: GcpK8sNodeService,
    private readonly k8sNamespaceService: K8sNamespaceService,
    private readonly k8sPodService: K8sPodService,
    private readonly k8sNodeService: K8sNodeService,
    private readonly dataMappingService: DataMappingService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ContainerCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const gcpCluster = await this.gcpK8sClusterService.fetchAll(integration)
        return gcpCluster.map((item) => ({
          ...GcpK8sClusterTransform(item),
          jobInfoId,
        }))
      }
      case CloudProvider.AWS: {
        return await this.awsKubernetesClusterService.fetchAll(
          integration,
          jobInfoId,
        )
      }
      case CloudProvider.AZURE: {
        const azureClusters =
          await this.azureK8sClusterService.fetchAll(integration)
        return azureClusters.map((item) => ({
          ...AzureAksClusterTransform(item),
          jobInfoId,
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async syncData(integration: Integration): Promise<void> {
    const { provider } = integration
    const resourceData = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
            resourceType: { name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER },
          },
        },
        include: {
          container: true,
        },
      })

    const resourceDataIds = resourceData.map((item) => item.id)

    let dataContainers: ContainerCreateManyInput[] = []
    switch (provider) {
      case CloudProvider.GCP: {
        dataContainers = resourceData.map((item) => {
          const variant: any = item.variant
          return {
            name: item.name,
            variant: variant,
            isDeleted: item.isDeleted,
            resourceDataId: item.id,
            clusterIpv4Cidr: variant?.clusterIpv4Cidr,
            autoScaling: !_.isEmpty(variant?.autoscaling),
            autopilot: !!variant?.autopilot?.enabled,
            version: variant.initialClusterVersion,
            type: ContainerType.GKE,
          }
        })
        break
      }

      case CloudProvider.AZURE: {
        dataContainers = resourceData.map((item) => {
          const variant: any = item.variant
          return {
            name: item.name,
            variant: variant,
            isDeleted: item.isDeleted,
            resourceDataId: item.id,
            clusterIpv4Cidr: variant.networkProfile?.serviceCidr,
            autoScaling: false, // AZURE doesn't have this field
            autopilot: false, // AZURE doesn't have this field
            version: variant.currentKubernetesVersion,
            type: ContainerType.AKS,
          }
        })
        break
      }
      case CloudProvider.AWS: {
        // Copy data from ResourceData to Container
        dataContainers = resourceData.map((item) => {
          const clusterRaw: Cluster = item.variant as Cluster
          return {
            name: item.name,
            variant: clusterRaw,
            isDeleted: item.isDeleted,
            resourceDataId: item.id,
            clusterIpv4Cidr:
              clusterRaw.kubernetesNetworkConfig?.serviceIpv4Cidr,
            version: clusterRaw.version,
            autoScaling:
              clusterRaw.tags['k8s.io/cluster-autoscaler/enabled'] === 'true',
            autopilot: undefined, // TODO: check it
            type: ContainerType.EKS,
          }
        })
        break
      }
      default:
        this.logger.warn(`not sync K8s container in ${provider}`)
        break
    }

    const containers = await this.prisma.container.findMany({
      where: { resourceDataId: { in: resourceDataIds } },
    })

    const dbContainerIds = containers.map((item) => item.resourceDataId)
    const cloudContainerIds = dataContainers.map((item) => item.resourceDataId)

    const newContainers = dataContainers.filter(
      (item) => !dbContainerIds.includes(item.resourceDataId),
    )

    // Only AWS resource
    if (integration.provider === CloudProvider.AWS) {
      if (!ArrayUtils.isEmpty(newContainers)) {
        const newResourceData = resourceData
          .filter((item) => !item.container)
          .map((item) => {
            return {
              ...item,
              variant: {
                ...(item.variant as object),
                regionId: item.regionId,
              },
            }
          })

        this.dataMappingService
          .create(
            integration,
            ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
            newResourceData as ResourceDataInterface[],
          )
          .catch((err) => this.logger.error(err))
      }
    }

    const deleteContainers = containers.filter(
      (item) => !cloudContainerIds.includes(item.resourceDataId),
    )

    const updateContainers = containers
      .filter((item) => cloudContainerIds.includes(item.resourceDataId))
      .map((item) => ({
        ...item,
        ...dataContainers.find((i) => i.resourceDataId === item.resourceDataId),
      }))

    for (const item of deleteContainers) {
      await this.prisma.container.update({
        data: { isDeleted: { set: true } },
        where: { id: item.id },
      })
    }

    for (const item of updateContainers) {
      await this.prisma.container.update({
        data: item,
        where: { id: item.id },
      })
    }

    if (newContainers?.length) {
      await this.prisma.container.createMany({ data: newContainers })
    }
    // Create K8s Node
    // Order sync data: K8s Cluster -> K8s Node && K8s Pv
    // -> K8s Namespace -> K8s Pod ->K8s PersistentVolumeClaim
    try {
      await this.syncK8sNode(integration, resourceData)
    } catch (err) {
      this.logger.error(`Sync Node data error: ${err}`)
    }
    try {
      await this.persistentVolumesService.syncDataPersistentVolume(
        integration,
        resourceData,
      )
    } catch (err) {
      this.logger.error(`Sync PersistentVolumes data error: ${err}`)
    }
    try {
      await this.k8sNamespaceService.syncData(integration, resourceData)
    } catch (err) {
      this.logger.error(`Sync Namespace data error: ${err}`)
    }
    try {
      await this.k8sPodService.syncData(integration, resourceData)
    } catch (err) {
      this.logger.error(`Sync Pod data error: ${err}`)
    }
    try {
      await this.persistentVolumesService.syncDataPersistentVolumeClaim(
        integration,
        resourceData,
      )
    } catch (err) {
      this.logger.error(`Sync PersistentVolumesClaims data error: ${err}`)
    }
    // Sync Tags
    try {
      await this.k8sNamespaceService.syncLabels(integration.orgId)
    } catch (err) {
      this.logger.warn('Sync Namespace labels error:', err)
    }
    try {
      await this.k8sPodService.syncLabels(integration.orgId)
    } catch (err) {
      this.logger.warn('Sync Pod labels error:', err)
    }
  }

  /**
   * It takes an integration and a list of resource data IDs (Type ResourceTypeEnum.CONTAINER_K8S_CLUSTER),
   * and then it syncs the Kubernetes nodes for that integration
   * @param {Integration} integration - Integration
   * @param resourceData
   */
  async syncK8sNode(
    integration: Integration,
    resourceData: Array<ResourceData>,
  ) {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.GCP: {
        const resourceDataIds = resourceData.map((item) => item.id)
        await this.gcpK8sNodeService.syncData(integration, resourceDataIds)
        break
      }
      case CloudProvider.AZURE: {
        await this.azureK8sClusterService.fetchNodes(integration, resourceData)
        break
      }
      case CloudProvider.AWS: {
        await this.awsKubernetesClusterService.fetchNodes(
          integration,
          resourceData,
        )
        break
      }
      default:
        this.logger.warn(`not sync K8s node in ${provider}`)
    }
  }

  // TODO: add documentation, and caching the result
  async describeClustersOverview(
    user: CurrentUserInterface,
  ): Promise<Array<ClusterCardOverviewEntity>> {
    const cspQuery = this.prisma.integration.findMany({
      distinct: ['provider'],
      select: {
        id: true,
      },
      where: {
        isDeleted: false,
        ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
        jobInfo: {
          some: {
            AND: [
              {
                resourceType: {
                  name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
                },
              },
              {
                resourceData: {
                  some: {
                    isDeleted: false,
                  },
                },
              },
            ],
          },
        },
      },
    })

    const countAccountsQuery = this.prisma.integration.count({
      where: {
        isDeleted: false,
        ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
        jobInfo: {
          some: {
            AND: [
              {
                resourceType: {
                  name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
                },
              },
              {
                resourceData: {
                  some: {
                    isDeleted: false,
                  },
                },
              },
            ],
          },
        },
      },
    })

    const countClustersQuery = this.prisma.container.count({
      where: {
        isDeleted: false,
        resourceData: {
          isDeleted: false,
          jobInfo: {
            integration: {
              isDeleted: false,
              ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
            },
          },
        },
      },
    })

    const countNodesQuery = this.prisma.containerNode.count({
      where: {
        isDeleted: false,
        container: {
          isDeleted: false,
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: {
                isDeleted: false,
                ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
              },
            },
          },
        },
      },
    })
    const [csp, countAccounts, countClusters, countNodes] = await Promise.all([
      cspQuery,
      countAccountsQuery,
      countClustersQuery,
      countNodesQuery,
    ])

    const countCSP = csp.length

    const totalCsp: ClusterCardOverviewEntity = {
      label: TitleClusterCardOverview.TOTAL_CSP,
      displayName: DisplayNameClusterCardOverview.TOTAL_CLOUD_PROVIDERS,
      value: countCSP,
    }

    const totalAccounts: ClusterCardOverviewEntity = {
      label: TitleClusterCardOverview.TOTAL_ACCOUNTS,
      displayName: DisplayNameClusterCardOverview.TOTAL_CLOUD_ACCOUNTS,
      value: countAccounts,
    }

    const totalClusters: ClusterCardOverviewEntity = {
      label: TitleClusterCardOverview.TOTAL_CLUSTERS,
      displayName: DisplayNameClusterCardOverview.TOTAL_CLUSTERS,
      value: countClusters,
    }

    const totalNodes: ClusterCardOverviewEntity = {
      label: TitleClusterCardOverview.TOTAL_NODES,
      displayName: DisplayNameClusterCardOverview.TOTAL_NODES,
      value: countNodes,
    }

    return [totalCsp, totalAccounts, totalClusters, totalNodes]
  }

  // TODO: add documentation, and caching the result
  async describeClusters(
    user: CurrentUserInterface,
    describeClustersArgs: DescribeClusterResourceDataArgs,
  ): Promise<IPaginatedType<ClusterResourceDataEntity>> {
    const query = this.buildFindManyClustersArgs(user, describeClustersArgs)

    const clusters = await this.prisma
      .withExtension()
      .resourceData.findMany(query as any)

    for (const cluster of clusters) {
      cluster['monthToDateCost'] = await this.getMonthToDateCost(
        cluster as unknown as K8sClusterEntity,
      )
      let nodeCount: number | null = null
      // ? To prevent error: parsing `id` from null. Issue: MCP-4927.
      // ? This issue happenned when something wrong in data-syncing job between ResourceData <-> Container tables
      if (cluster['container']?.id) {
        nodeCount = await this.prisma.containerNode.count({
          where: {
            containerId: cluster['container'].id,
            isDeleted: false,
          },
        })
      }
      cluster['container'] = { _count: { containerNode: nodeCount } }
    }

    return PaginationUtils.buildPaginated<ClusterResourceDataEntity>(
      this.prisma.resourceData,
      clusters,
      query,
    )
  }

  // TODO: add documentation
  async describeCluster(
    user: CurrentUserInterface,
    describeClusterArgs: DescribeClusterArgs,
  ): Promise<K8sClusterEntity> {
    const query = this.buildFindUniqueClustersArgs(describeClusterArgs)

    const cluster = await this.prisma.resourceData.findFirst(query)

    if (!cluster) {
      throw new BadRequestException(ErrorMessage.CLUSTER_NOT_FOUND)
    }
    const nodeCount = await this.prisma.containerNode.count({
      where: {
        containerId: cluster['container'].id,
        isDeleted: false,
      },
    })
    cluster['container'] = { _count: { containerNode: nodeCount } }
    return this.deserializeCluster(cluster)
  }

  // TODO: add documentation
  private buildFindUniqueClustersArgs(
    describeClusterArgs: DescribeClusterArgs,
  ): Prisma.ResourceDataFindUniqueArgs {
    const { id } = describeClusterArgs
    const where = { id, isDeleted: false }

    const include: Prisma.ResourceDataInclude = {
      jobInfo: {
        select: {
          id: true,
          integration: {
            select: {
              id: true,
              provider: true,
            },
          },
        },
      },
      container: {
        select: { id: true },
      },
    }

    return { where, include }
  }

  async getMonthToDateCost(cluster: K8sClusterEntity): Promise<number> {
    // get first day of this month
    const firstDayOfThisMonth = moment()
      .startOf('month')
      .format(DATE_FORMAT.DATE)

    try {
      const mtdCost = await this.prisma.costMonthly.findFirst({
        where: {
          cloudId: cluster.cloudId,
          date: new Date(firstDayOfThisMonth),
          jobInfo: {
            integration: {
              id: cluster.jobInfo.integration.id,
              isDeleted: false,
            },
          },
        },
        select: {
          amountInUsd: true,
        },
      })
      let cost = mtdCost?.amountInUsd || 0

      const nodes = await this.prisma.containerNode.findMany({
        where: {
          container: {
            resourceDataId: cluster.id,
          },
          isDeleted: false,
        },
      })

      if (nodes.length) {
        const nodesCloudId = nodes.map((node) => node.cloudId)
        const mtdNodes = await this.prisma.costMonthly.findMany({
          where: {
            cloudId: { in: nodesCloudId },
            date: new Date(firstDayOfThisMonth),
            jobInfo: {
              integration: {
                id: cluster.jobInfo.integration.id,
                isDeleted: false,
              },
            },
          },
        })

        const sumMtdNodes = mtdNodes.reduce(
          (sum, node) => (sum += node.amountInUsd),
          0,
        )
        cost += sumMtdNodes
      }

      return cost
    } catch (e) {
      this.logger.error(e)
      return undefined
    }
  }

  async getConfiguration(
    cluster: K8sClusterEntity,
    user: CurrentUserInterface,
  ) {
    const nodes = await this.prisma.containerNode.findMany({
      where: {
        container: {
          resourceData: {
            id: cluster.id,
            isDeleted: false,
          },
        },
        isDeleted: false,
      },
      include: {
        resourceType: true,
      },
    })

    const utilization = await this.k8sNodeService.describeNodesUtilizationCards(
      user,
      cluster.resourceDataId,
    )

    const configurationsMapping = {}
    const mappingNodes = nodes.map((node) => {
      const provider = cluster.jobInfo?.integration?.provider
      let type
      let region
      const accruedCost = node.accruedCost
      const pricing = node.resourceType?.label
      const potentialSaving = null // TODO: not supported yet

      switch (provider) {
        case CloudProvider.AWS: {
          const variant = node.variant as any
          type = variant.InstanceType
          region = variant?.Placement?.AvailabilityZone?.slice(0, -1)
          break
        }
        case CloudProvider.AZURE: {
          const variant = node.variant as any
          type =
            variant?.metadata?.labels['node.kubernetes.io/instance-type'] ||
            'Virtual'
          region =
            variant?.metadata?.labels[
              'failure-domain.beta.kubernetes.io/region'
            ]
          break
        }
        case CloudProvider.GCP: {
          const variant = node.variant as any
          type = variant?.cvtMachineTypeInfo?.name
          region = variant.cvtMachineTypeInfo?.zone
          break
        }
        default: {
          this.logger.warn(
            `Provider ${provider} is not supported for configuration mapping`,
          )
        }
      }
      return {
        provider,
        type,
        region,
        pricing,
        potentialSaving,
        accruedCost,
      }
    })
    const listInstanceType = await this.prisma.instanceTypeMapping.findMany({
      where: {
        OR: mappingNodes.map((node) => ({
          provider: node.provider,
          name: node.type,
          regionId: node.region,
        })),
      },
    })
    const instanceTypeObject = {}
    for (const instanceType of listInstanceType) {
      const key = this.buildKeyToMapInstanceType(
        CloudProvider[instanceType.provider],
        instanceType.name,
        instanceType.regionId,
      )
      instanceTypeObject[key] = {
        cpu: instanceType.cpu,
        memory: instanceType.memory,
      }
    }
    for (const node of mappingNodes) {
      const key = this.buildKeyToMapInstanceType(
        node.provider,
        node.type,
        node.region,
      )
      const keyWithPricing = `${key}---${node.pricing}`
      if (!configurationsMapping[keyWithPricing]) {
        configurationsMapping[keyWithPricing] = {
          cpu: null,
          instanceType: node.type,
          memory: null,
          potentialSaving: null,
          pricing: node.pricing,
          qty: 0,
          totalCost: 0,
          ...utilization,
        }
      }
      if (instanceTypeObject[key]) {
        configurationsMapping[keyWithPricing].cpu +=
          instanceTypeObject[key]?.cpu
        configurationsMapping[keyWithPricing].memory +=
          instanceTypeObject[key]?.memory
      }
      configurationsMapping[keyWithPricing].qty += 1
      configurationsMapping[keyWithPricing].totalCost += node.accruedCost
    }
    return Object.values(configurationsMapping)
  }
  private buildKeyToMapInstanceType(
    provider: CloudProvider,
    type: string,
    region: string,
  ) {
    return `${provider}---${type}---${region}`
  }
  async getMonthlyAverageCost(
    cluster: K8sClusterEntity,
    averageMonthlyCostArgs: AverageMonthlyCostArgs,
  ): Promise<number> {
    const { period } = averageMonthlyCostArgs
    const provider = cluster.jobInfo.integration.provider

    // Check provider
    switch (provider) {
      case CloudProvider.AWS:
      case CloudProvider.AZURE:
      case CloudProvider.GCP:
        return this.getMonthlyAverageCostThroughResourceDataCost(
          cluster,
          period,
        )
      default:
        this.logger.error(`Provider ${provider} is not supported`)
        return undefined
    }
  }

  async getOverviewNodes(
    cluster: K8sClusterEntity,
  ): Promise<OverviewNodesArgs> {
    const onDemandPromise = this.prisma.containerNode.count({
      where: {
        isDeleted: false,
        container: {
          resourceDataId: cluster.id,
        },
        resourceType: {
          name: ResourceTypeEnum.CE_INSTANCE,
        },
      },
    })

    const spotPromise = this.prisma.containerNode.count({
      where: {
        isDeleted: false,
        container: {
          resourceDataId: cluster.id,
        },
        resourceType: {
          name: ResourceTypeEnum.CE_SPOT_INSTANCE,
        },
      },
    })

    const reservedPromise = await this.prisma.containerNode.count({
      where: {
        isDeleted: false,
        container: {
          resourceDataId: cluster.id,
        },
        resourceType: {
          name: ResourceTypeEnum.CE_RESERVED_INSTANCE,
        },
      },
    })

    const [onDemand, spot, reserved] = await Promise.all([
      onDemandPromise,
      spotPromise,
      reservedPromise,
    ])

    return {
      onDemand,
      spot,
      reserved,
    }
  }

  // TODO: need search by Provider and Status (check User Story)
  private buildFindManyClustersArgs(
    user: CurrentUserInterface,
    describeClustersArgs: DescribeClusterResourceDataArgs,
  ): Prisma.ResourceDataFindManyArgs {
    const { cursor, take, skip, clusterResourcesIds, filter } =
      describeClustersArgs

    const where: Prisma.ResourceDataWhereInput = {
      AND: [
        {
          isDeleted: false,
          id:
            clusterResourcesIds?.length > 0
              ? { in: clusterResourcesIds }
              : undefined,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
              isDeleted: false,
            },
            resourceType: {
              name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
            },
          },
        },
        ...PrismaUtils.buildFilterQueryForContainerCluster(filter),
      ],
    }

    const include: Prisma.ResourceDataInclude = {
      jobInfo: {
        select: {
          integration: {
            select: {
              id: true,
              provider: true,
            },
          },
        },
      },
      container: {
        select: { id: true },
      },
    }
    return {
      where,
      include,
      orderBy: { createdAt: 'desc' }, // TODO: add orderBy
      cursor: cursor ? cursor : undefined,
      take: take,
      skip: skip,
    }
  }

  private deserializeCluster(
    resourceData: ResourceData | any,
  ): K8sClusterEntity {
    const provider = resourceData.jobInfo?.integration?.provider
    switch (provider) {
      case CloudProvider.AWS:
        return this.deserializeAwsCluster(resourceData)
      case CloudProvider.AZURE:
        return this.deserializeAzureCluster(resourceData)
      case CloudProvider.GCP:
        return this.deserializeGcpCluster(resourceData)
      default:
        this.logger.error(`Provider ${provider} not supported`)
    }
  }

  private deserializeAwsCluster(
    resourceData: ResourceData | any,
  ): K8sClusterEntity {
    const container = resourceData.variant as Cluster
    const containerModal = resourceData.container as Container
    const tags = Object.keys(container.tags).map(
      (key) => `${key}: ${container.tags[key]}`,
    )
    const details: Array<AssetDetailInterface> = this.generateClusterDetails({
      cloudId: resourceData.cloudId,
      serviceCIDR:
        container.kubernetesNetworkConfig.serviceIpv4Cidr ||
        container.kubernetesNetworkConfig.serviceIpv6Cidr,
      createdOn: container.createdAt,
      id: resourceData.id,
      nodeCount: resourceData.container?._count?.containerNode,
      platformVersion: container.platformVersion,
      kubernetesVersion: container.version,
    })

    return {
      ...resourceData,
      resourceDataId: resourceData.id,
      provider: resourceData.jobInfo?.integration?.provider,
      autoScaling: containerModal?.autoScaling,
      autopilot: containerModal?.autopilot,
      details,
      tags,
    }
  }

  private deserializeAzureCluster(
    resourceData: ResourceData | any,
  ): K8sClusterEntity {
    const container = resourceData.variant as ManagedCluster
    const containerModal = resourceData.container as Container
    const tags: string[] = Object.keys(container.tags).map(
      (key) => `${key}: ${container.tags[key]}`,
    )
    const details: Array<AssetDetailInterface> = this.generateClusterDetails({
      createdOn: undefined,
      id: resourceData.id,
      nodeCount: resourceData.container?._count?.containerNode,
      // platformVersion: '',
      cloudId: resourceData.cloudId,
      serviceCIDR: container.networkProfile?.serviceCidr,
      podCIDR: container.networkProfile?.podCidr,
      kubernetesVersion: container.kubernetesVersion,
    })
    return {
      ...resourceData,
      resourceDataId: resourceData.id,
      provider: resourceData.jobInfo?.integration?.provider,
      autoScaling: containerModal?.autoScaling,
      autopilot: containerModal?.autopilot,
      details,
      tags,
    }
  }

  private deserializeGcpCluster(
    resourceData: ResourceData | any,
  ): K8sClusterEntity {
    const container =
      resourceData.variant as gcp.protos.google.container.v1.ICluster
    const containerModal = resourceData.container as Container
    const tags: string[] = [] // currently not have the information
    const details: Array<AssetDetailInterface> = this.generateClusterDetails({
      cloudId: resourceData.cloudId,
      createdOn: container.createTime,
      id: resourceData.id,
      kubernetesVersion: container.currentMasterVersion,
      nodeCount: resourceData.container?._count?.containerNode,
      serviceCIDR: container.clusterIpv4Cidr,
    })
    return {
      ...resourceData,
      resourceDataId: resourceData.id,
      provider: resourceData.jobInfo?.integration?.provider,
      autoScaling: containerModal?.autoScaling,
      autopilot: containerModal?.autopilot,
      details,
      tags,
    }
  }

  private generateClusterDetails(
    k8sClusterDetail: K8sClusterDetail,
  ): Array<AssetDetailInterface> {
    return [
      {
        order: 1,
        title: 'Cluster ID',
        value: k8sClusterDetail.cloudId,
        key: 'clusterId',
      },
      {
        order: 2,
        title: 'Kubernetes Version',
        value: k8sClusterDetail.kubernetesVersion,
        key: 'kubernetesVersion',
      },
      {
        order: 3,
        title: 'Platform Version',
        value: k8sClusterDetail.platformVersion,
        key: 'platformVersion',
      },
      {
        order: 4,
        title: 'Node Count',
        value: k8sClusterDetail.nodeCount,
        key: 'nodeCount',
      },
      {
        order: 5,
        title: 'Persistent Volume Count',
        value: k8sClusterDetail.persistentVolumeCount,
        key: 'persistentVolumeCount',
      },
      {
        order: 6,
        title: 'Deployment count',
        value: k8sClusterDetail.deploymentCount,
        key: 'deploymentCount',
      },
      {
        order: 7,
        title: 'Pod CIDR',
        value: k8sClusterDetail.podCIDR,
        key: 'podCidr',
      },
      {
        order: 8,
        title: 'Service CIDR',
        value: k8sClusterDetail.serviceCIDR,
        key: 'serviceCidr',
      },
      {
        order: 9,
        title: 'Created On',
        value: k8sClusterDetail.createdOn,
        key: 'createdOn',
      },
    ]
  }

  private async getMonthlyAverageCostThroughResourceDataCost(
    cluster: K8sClusterEntity,
    period: number,
  ): Promise<number> {
    const { cloudId } = cluster

    const lastMonth = moment().subtract(1, 'month')

    // get last N = period
    const lastNMonths = lastMonth.clone().subtract(period, 'months')

    try {
      const averageCost = await this.prisma.costMonthly.aggregate({
        where: {
          cloudId,
          jobInfo: {
            integration: {
              id: cluster.jobInfo.integration.id,
            },
          },
          date: {
            gt: lastNMonths.toDate(),
            lt: lastMonth.toDate(),
          },
        },
        orderBy: {
          date: OrderDirection.desc,
        },
        _avg: {
          amountInUsd: true,
        },
        take: period,
      })

      return averageCost?._avg?.amountInUsd
    } catch (e) {
      this.logger.error(e)
      return undefined
    }
  }

  async getInstallAgentCommand(
    user: CurrentUserInterface,
    clusterId: number,
  ): Promise<InstallAgentCommand> {
    // Validate clusterId
    const cluster = await this.prisma.container.findFirst({
      where: {
        isDeleted: false,
        resourceData: {
          id: clusterId,
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
              isDeleted: false,
            },
          },
        },
      },
    })
    if (!cluster) {
      throw new NotFoundException('Cluster not found')
    }
    const dataToEncrypt = {
      orgId: user.orgId,
      clusterId,
      timestamp: new Date().getTime(),
    }
    const token = TokenUtil.encryptTokenAes(JSON.stringify(dataToEncrypt))
    const command = `curl -H "Authorization: Token ${token}" "${process.env.CLOUD_PROVIDER_DRIVER_HOST}/cluster/agent.yaml" | kubectl apply -f -`
    return {
      command,
    }
  }

  async generateAgentYaml(data: {
    clusterId: number
    orgId: number
  }): Promise<string> {
    const { clusterId, orgId } = data
    const cluster = await this.prisma.container.findFirst({
      where: {
        isDeleted: false,
        resourceData: {
          isDeleted: false,
          id: clusterId,
          jobInfo: {
            integration: {
              orgId,
              isDeleted: false,
            },
          },
        },
      },
      select: {
        id: true,
        name: true,
        resourceData: {
          select: {
            cloudId: true,
            jobInfo: {
              select: {
                integration: {
                  select: {
                    provider: true,
                    id: true,
                  },
                },
              },
            },
          },
        },
      },
    })
    if (!cluster) {
      throw new NotFoundException('Cluster not found')
    }
    const provider = cluster.resourceData?.jobInfo?.integration?.provider
    const dataToEncrypt = {
      orgId: orgId,
      clusterId: clusterId,
      clusterName: cluster.name,
      provider: provider,
      clusterCloudId: cluster.resourceData?.cloudId,
      integrationId: cluster.resourceData?.jobInfo?.integration?.id,
    }
    const API_KEY = TokenUtil.createTokenJwt(
      dataToEncrypt,
      process.env.JWT_SECRET,
      false,
    )
    const AGENT_HOST = process.env.AGENT_HOST
    let yamlFile: string
    switch (provider) {
      case CloudProvider.AWS: {
        yamlFile = fs.readFileSync('./yaml/eks.yaml', 'utf8')
        break
      }
      case CloudProvider.GCP: {
        yamlFile = fs.readFileSync('./yaml/gke.yaml', 'utf8')
        break
      }
      case CloudProvider.AZURE: {
        yamlFile = fs.readFileSync('./yaml/aks.yaml', 'utf8')
        break
      }
      default:
        this.logger.warn('Cluster type not supported')
        return 'Cluster type not supported'
    }

    return yamlFile
      .replace(
        '__API_KEY__',
        Buffer.from(`Bearer ${API_KEY}`).toString('base64'),
      )
      .replace('__AGENT_HOST__', AGENT_HOST)
  }

  async describeOverviewClusterCost(
    user: CurrentUserInterface,
    describeClusterCostArgs: DescribeClusterCostArgs,
  ): Promise<ClusterCostOverviewEntity[]> {
    const { provider } = describeClusterCostArgs
    const cloudProvider = CloudProvider[provider] || undefined
    const [costOnDemain, costSpot, costReserved] =
      await this.k8sNodeService.describeOverviewNodeCost(user, provider)

    const query = this.buildFindManyClustersArgs(user, {
      filter: { provider: cloudProvider },
    })

    const clusters = await this.prisma
      .withExtension()
      .resourceData.findMany(query as any)
    if (clusters?.length) {
      const clusterCloudIds = clusters.map((cluster) => cluster.cloudId)
      const firstDayOfThisMonth = moment()
        .startOf('month')
        .format(DATE_FORMAT.DATE)
      const mtdCost = await this.prisma.costMonthly.findMany({
        where: {
          cloudId: {
            in: clusterCloudIds,
          },
          date: new Date(firstDayOfThisMonth),
          jobInfo: {
            integration: {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
              provider: cloudProvider,
              isDeleted: false,
            },
          },
        },
        select: {
          cloudId: true,
          date: true,
          amountInUsd: true,
        },
      })
      costOnDemain.value += mtdCost.reduce(
        (sum, item) => sum + item.amountInUsd,
        0,
      )
    }

    return [costOnDemain, costSpot, costReserved]
  }

  async describeClustersUtilizationChart(
    user: CurrentUserInterface,
    describeClustersUtilizationChartArgs: DescribeClustersUtilizationChartArgs,
  ) {
    const { orgId } = user
    const { startDate, endDate, period, clusterId } =
      describeClustersUtilizationChartArgs

    if (moment(startDate).isAfter(endDate)) {
      throw new BadRequestException('Start date must be before end date')
    }

    if (!clusterId) {
      throw new BadRequestException('CloudId should be Int')
    }

    let clusterInfo
    if (clusterId) {
      const cluster = await this.prisma.container.findFirst({
        where: {
          resourceDataId: clusterId,
          isDeleted: false,
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
        },
      })
      if (!cluster) {
        throw new NotFoundException('Cluster not found')
      }
      clusterInfo = {
        clusterName: cluster?.name,
        resourceDataId: cluster?.resourceDataId,
        clusterclusterName: cluster?.name,
      }
    }

    switch (period) {
      case 'DAILY': {
        const query = await this.buildQueryGetClustersUtilization(
          orgId,
          'hour',
          24,
          clusterInfo,
        )
        const utilization = await this.transformClustersUtilization(
          orgId,
          query,
        )
        if (utilization.length === 0) {
          return {
            utilization: [],
            avg: {
              cpuUtilization: 0,
              memUtilization: 0,
              cpuRequested: 0,
              memRequested: 0,
            },
          }
        }
        return {
          utilization,
          avg: {
            cpuUtilization:
              utilization.reduce((acc, item) => acc + item.cpuUtilization, 0) /
              utilization.length,
            memUtilization:
              utilization.reduce((acc, item) => acc + item.memUtilization, 0) /
              utilization.length,
            cpuRequested: utilization[0].cpuRequested,
            memRequested: utilization[0].memRequested,
          },
        }
      }
      case 'WEEKLY': {
        const query = await this.buildQueryGetClustersUtilization(
          orgId,
          'day',
          7,
          clusterInfo,
        )
        const utilization = await this.transformClustersUtilization(
          orgId,
          query,
        )
        if (utilization.length === 0) {
          return {
            utilization: [],
            avg: {
              cpuUtilization: 0,
              memUtilization: 0,
              cpuRequested: 0,
              memRequested: 0,
            },
          }
        }
        return {
          utilization,
          avg: {
            cpuUtilization:
              utilization.reduce((acc, item) => acc + item.cpuUtilization, 0) /
              utilization.length,
            memUtilization:
              utilization.reduce((acc, item) => acc + item.memUtilization, 0) /
              utilization.length,
            cpuRequested: utilization[0].cpuRequested,
            memRequested: utilization[0].memRequested,
          },
        }
      }
      case 'MONTHLY': {
        const query = await this.buildQueryGetClustersUtilization(
          orgId,
          'day',
          30,
          clusterInfo,
        )
        const utilization = await this.transformClustersUtilization(
          orgId,
          query,
        )
        if (utilization.length === 0) {
          return {
            utilization: [],
            avg: {
              cpuUtilization: 0,
              memUtilization: 0,
              cpuRequested: 0,
              memRequested: 0,
            },
          }
        }
        return {
          utilization,
          avg: {
            cpuUtilization:
              utilization.reduce((acc, item) => acc + item.cpuUtilization, 0) /
              utilization.length,
            memUtilization:
              utilization.reduce((acc, item) => acc + item.memUtilization, 0) /
              utilization.length,
            cpuRequested: utilization[0].cpuRequested,
            memRequested: utilization[0].memRequested,
          },
        }
      }
      case 'CUSTOM': {
        const start = moment(startDate).utc().startOf('day').toISOString()
        const end = moment(endDate).utc().endOf('day').toISOString()
        const query = await this.buildQueryGetClustersCustomUtilization(
          orgId,
          start,
          end,
          clusterInfo,
        )

        const utilization = await this.transformClustersUtilization(
          orgId,
          query,
        )
        if (utilization.length === 0) {
          return {
            utilization: [],
            avg: {
              cpuUtilization: 0,
              memUtilization: 0,
              cpuRequested: 0,
              memRequested: 0,
            },
          }
        }

        return {
          utilization,
          avg: {
            cpuUtilization:
              utilization.reduce((acc, item) => acc + item.cpuUtilization, 0) /
              utilization.length,
            memUtilization:
              utilization.reduce((acc, item) => acc + item.memUtilization, 0) /
              utilization.length,
            cpuRequested: utilization[0].cpuRequested,
            memRequested: utilization[0].memRequested,
          },
        }
      }
      default:
        throw new BadRequestException('Period is not valid')
    }
  }

  private async buildQueryGetClustersUtilization(
    orgId: number,
    unit = 'hour',
    days: number,
    clusterInfo?: {
      clusterName: string
      resourceDataId: number
      clusterclusterName: string
    },
  ) {
    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const clusterWhere = clusterInfo?.resourceDataId
      ? Prisma.sql`kc."cloudverseId" = ${clusterInfo.resourceDataId}`
      : Prisma.sql`TRUE`

    const frequency = unit === 'hour' ? Prisma.sql`'hour'` : Prisma.sql`'day'`

    return Prisma.sql`
      SELECT
        AVG(kpu.cpu) AS cpu,
        AVG(kpu.mem) AS mem,
        DATE_TRUNC(${frequency}, kpu."createdAt") AS date
      FROM k8s_external_endpoint."K8sPodUtilization" kpu
        LEFT JOIN k8s_external_endpoint."K8sPod" kp ON kp.id = kpu."k8sPodId"
        LEFT JOIN k8s_external_endpoint."K8sCluster" kc ON kc.id = kp."clusterId"
      WHERE
        (kc."orgId" = ${orgId} OR kc."integrationId" IN (${Prisma.join(integrationIds)}))
        AND ${clusterWhere}
      GROUP BY DATE_TRUNC(${frequency}, kpu."createdAt")
      ORDER BY date DESC
      LIMIT ${days};
    `
  }

  private async buildQueryGetClustersCustomUtilization(
    orgId: number,
    startDate: string,
    endDate: string,
    clusterInfo?: {
      clusterName: string
      resourceDataId: number
      clusterclusterName: string
    },
  ) {
    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const clusterWhere = clusterInfo?.resourceDataId
      ? Prisma.sql`kc."cloudverseId" = ${clusterInfo.resourceDataId}`
      : Prisma.sql`TRUE`

    return Prisma.sql`
      SELECT
        AVG(kpu.cpu) AS cpu,
        AVG(kpu.mem) AS mem,
        DATE_TRUNC('day', kpu."createdAt") AS date
      FROM k8s_external_endpoint."K8sPodUtilization" kpu
        LEFT JOIN k8s_external_endpoint."K8sPod" kp ON kp.id = kpu."k8sPodId"
        LEFT JOIN k8s_external_endpoint."K8sCluster" kc ON kc.id = kp."clusterId"
      WHERE
        (kc."orgId" = ${orgId} OR kc."integrationId" IN (${Prisma.join(integrationIds)}))
        AND ${clusterWhere}
        AND kpu."createdAt" BETWEEN CAST(${startDate} AS TIMESTAMP)
        AND CAST(${endDate} AS TIMESTAMP)
      GROUP BY DATE_TRUNC('day', kpu."createdAt")
      ORDER BY date DESC;
    `
  }

  private async transformClustersUtilization(orgId: number, query: Prisma.Sql) {
    const result: Array<{
      cpu: number
      mem: number
      date: Date
    }> = await this.k8sPrisma.$queryRaw(query)

    const requested = await this.k8sPrisma.k8sPod.aggregate({
      where: {
        k8sCluster: {
          orgId,
        },
      },
      _sum: {
        cpuRequests: true,
        memRequests: true,
      },
    })

    return result.map((item) => ({
      cpuUtilization: Convert.convertMiniValueToCpu(item.cpu),
      cpuRequested: Convert.convertMiniValueToCpu(requested._sum.cpuRequests),
      memUtilization: Convert.convertMiniValueToGigaByte(item.mem),
      memRequested: Convert.convertMiniValueToGigaByte(
        requested._sum.memRequests,
      ),
      date: item.date,
    }))
  }

  async getCostTrendChartClusters(
    user: CurrentUserInterface,
    dto: CostTrendChartClustersQueryDto,
  ) {
    const { type } = dto
    const [onDemand, spot, reserved] =
      await this.k8sNodeService.getCostTrendChartNodes(user, dto)

    let clusterOnDemand
    switch (type) {
      case TrendChartTypeEnum.DAILY:
        clusterOnDemand = await this.getClusterCostDaily(user, dto)
        break
      case TrendChartTypeEnum.WEEKLY:
        clusterOnDemand = await this.getClusterCostWeekly(user, dto)
        break
      case TrendChartTypeEnum.MONTHLY:
        clusterOnDemand = await this.getClusterCostMonthly(user, dto)
        break
      default:
        break
    }

    if (clusterOnDemand) {
      onDemand.data = onDemand.data.map((item) => {
        const key = moment(item.date).format(DATE_FORMAT.DATE)
        if (clusterOnDemand[key]) {
          item.cost += clusterOnDemand[key].cost
          delete clusterOnDemand[key]
        }
        return item
      })
      onDemand.data.push(...Object.values(clusterOnDemand))
    }

    return [onDemand, spot, reserved]
  }

  async getClusterCostDaily(
    user: CurrentUserInterface,
    dto: CostTrendChartClustersQueryDto,
  ) {
    const { startDate, endDate } = dto
    const clusters = await this.prisma.withExtension().resourceData.findMany({
      where: {
        isDeleted: false,
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
            isDeleted: false,
          },
          resourceType: { name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER },
        },
      },
    })

    const cloudIds = clusters.map((cluster) => cluster.cloudId)
    const cost = await this.prisma.costDaily.groupBy({
      by: ['startDate'],
      _sum: { amountInUsd: true },
      where: {
        startDate: {
          gte: startDate,
          lte: endDate,
        },
        cloudId: { in: cloudIds },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
            isDeleted: false,
          },
        },
      },
      orderBy: [{ startDate: 'asc' }],
    })

    return cost.reduce((a, v) => {
      const label = moment(v.startDate).format(DATE_FORMAT.DATE)
      return {
        ...a,
        [label]: {
          date: moment(label).toISOString(),
          cost: v._sum.amountInUsd,
        },
      }
    }, {})
  }

  async getClusterCostWeekly(
    user: CurrentUserInterface,
    dto: CostTrendChartClustersQueryDto,
  ) {
    const results = {}
    const cost = await this.getClusterCostDaily(user, dto)
    const costList: any[] = Object.values(cost)

    for (const i of costList) {
      const key = moment(i.date).startOf('week').format(DATE_FORMAT.DATE)
      if (!(key in results)) {
        results[key] = { date: moment(key).toISOString(), cost: i.cost }
      } else {
        results[key].cost += i.cost
      }
    }

    return results
  }

  async getClusterCostMonthly(
    user: CurrentUserInterface,
    dto: CostTrendChartClustersQueryDto,
  ) {
    const results = {}
    const cost = await this.getClusterCostDaily(user, dto)
    const costList: any[] = Object.values(cost)

    for (const i of costList) {
      const key = moment(i.date).startOf('month').format(DATE_FORMAT.DATE)
      if (!(key in results)) {
        results[key] = { date: moment(key).toISOString(), cost: i.cost }
      } else {
        results[key].cost += i.cost
      }
    }

    return results
  }

  async getClusterPotentialSavings(
    user: CurrentUserInterface,
    resourceDataCluster: K8sClusterEntity,
  ): Promise<number> {
    // calculate potential savings
    const provider = resourceDataCluster.jobInfo.integration.provider
    const integrationId = resourceDataCluster.jobInfo.integration.id

    const containerNodes = await this.prisma.containerNode.findMany({
      where: {
        isDeleted: false,
        container: {
          resourceDataId: resourceDataCluster.id,
        },
      },
      select: {
        cloudId: true,
      },
    })

    switch (provider) {
      case 'AWS':
      case 'GCP':
      case 'AZURE': {
        const resourceData = await this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              cloudId: {
                in: containerNodes.map(({ cloudId }) => cloudId),
              },
              isDeleted: false,
              jobInfo: {
                integrationId,
              },
            },
          })
        if (!resourceData?.length) {
          // ? There is a case that container node are not available.
          this.logger.warn(
            `[${provider}][${integrationId}][Cluster resource data: ${resourceDataCluster.id}] Cluster nodes are not found.`,
          )
          return 0
        }

        const where: Prisma.RecommendationWhereInput = {
          AND: {
            resourceDataId: {
              in: resourceData.map((rd) => rd.id),
            },
            jobInfo: {
              integration: {
                id: integrationId ?? undefined,
                orgId: user.orgId,
                isDeleted: false,
              },
            },
            isDeleted: false,
            state: { not: RecommendationState.DISMISSED },
            AND: resourceData?.length
              ? undefined
              : {
                  OR: [
                    {
                      type: 'ACCOUNT',
                      resourceDataId: null,
                    },
                    {
                      type: 'ASSET',
                      resourceData: {
                        isDeleted: false,
                        jobInfo: {
                          integration: {
                            orgId: user.orgId,
                            isDeleted: false,
                          },
                        },
                      },
                    },
                  ],
                },
          },
        }

        const totalSavingAggregated =
          await this.prisma.recommendation.aggregate({
            where,
            _sum: {
              potentialSaving: true,
            },
          })
        return totalSavingAggregated?._sum?.potentialSaving || 0
      }
      default:
        this.logger.warn(`[${provider}] Provider is not supported yet.`)
        return 0
    }
  }
}
