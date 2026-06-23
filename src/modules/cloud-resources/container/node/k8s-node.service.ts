import { IPaginatedType } from '@common/abstractions/paginated.abstraction'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { PaginationConstant } from '@common/constants/pagination.constant'
import {
  DisplayNameNodeCardOverview,
  DisplayNameNodeCostOverview,
  TitleNodeCardOverview,
  TitleNodeCostOverview,
} from '@common/enums/container.enum'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { AssetDetailInterface } from '@common/interfaces/asset-detail.interface'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { NodeDetails } from '@common/types/node-details'
import { DescribeClusterNodeArgs } from '@modules/cloud-resources/container/node/args/describe-cluster-node.args'
import { DescribeClusterNodesArgs } from '@modules/cloud-resources/container/node/args/describe-cluster-nodes.args'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import {
  CloudProvider,
  ContainerNode,
  Prisma,
  RecommendationState,
  ContainerType,
} from '@prisma/client'
import moment from 'moment'
import { AverageMonthlyCostArgs } from './args/average-monthly-cost.args'
import { DescribeNodesTopSpendArgs } from './args/describe-nodes-top-spend.args'
import {
  ClusterNodeEntity,
  ContainerNodeIpAddress,
} from './entities/cluster-node.entity'
import { NodeCardOverviewEntity } from './entities/node-card-overview.entity'
import { NodeCostOverviewEntity } from './entities/node-cost-overview.entity'
import { NodeTopSpendEntity } from './entities/node-top-spend.entity'
import { K8sPrismaService } from '../../../prisma/k8s.prisma.service'
import {
  Convert,
  IntegrationUtils,
  PrismaUtils,
  RedisCacheUtils,
} from '../../../../utils'
import { ResourceMetricsService } from '../../../resource-metrics/resource-metrics.service'
import { PerformanceMetricsTypeEnum } from '../../../../@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { RedisCacheService } from '../../../redis-cache/redis-cache.service'
import { DescribeNodesUtilizationChartArgs } from './args/describe-nodes-utilization-chart.args'
import { CostTrendChartNodesQueryDto } from './args/cost-trend-chart-nodes.args'
import { TrendChartTypeEnum } from '@common/enums/trend-chart.enum'
import _ from 'lodash'
import { ContainerNodeUtils } from '../utils/node.utils'
import { DATE_FORMAT, DURATION } from '@common/constants/time.constant'

// ? This type should be updated due to changes made to private property `containerNodeInclude`
type ContainerNodeFromIncludeReturnType = ContainerNode & {
  resourceType: {
    name: string
    id: number
  }
  _count: {
    containerPod: number
  }
  container: {
    name: string
    resourceData: {
      id: number
      jobInfo: {
        id: number
        integration: {
          id: number
          provider: CloudProvider
        }
      }
      regionId: string
    }
    id: number
    type: ContainerType
  }
}

@Injectable()
export class K8sNodeService {
  private logger = new Logger(K8sNodeService.name)
  private containerNodeInclude: Prisma.ContainerNodeInclude = {
    container: {
      select: {
        id: true,
        name: true,
        resourceData: {
          select: {
            id: true,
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
            regionId: true,
          },
        },
        type: true,
      },
    },
    resourceType: {
      select: {
        id: true,
        name: true,
      },
    },
    _count: {
      select: {
        containerPod: true,
      },
    },
  }

  constructor(
    private readonly prisma: PrismaService,
    private readonly k8sPrisma: K8sPrismaService,
    private readonly resourceMetricsService: ResourceMetricsService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  // TODO: add documentation
  async describeClusterNodes(
    user: CurrentUserInterface,
    describeClusterNodesArgs: DescribeClusterNodesArgs = {},
  ): Promise<IPaginatedType<ClusterNodeEntity>> {
    const query = this.buildFindManyClusterNodesArgs(
      user,
      describeClusterNodesArgs,
    )
    const nodes = await this.prisma.containerNode.findMany(query)

    const nodesTransformed = nodes.map((node) => this.deserializeNode(node))

    return PaginationUtils.buildPaginated(
      this.prisma.containerNode,
      nodesTransformed,
      query,
    )
  }

  async describeNode(
    user: CurrentUserInterface,
    describeClusterNodeArgs: DescribeClusterNodeArgs,
  ): Promise<ClusterNodeEntity> {
    const { id } = describeClusterNodeArgs
    const node = (await this.prisma.containerNode.findFirst({
      where: {
        id,
        isDeleted: false,
      },
      include: this.containerNodeInclude,
    })) as unknown as ContainerNodeFromIncludeReturnType

    if (!node) {
      throw new BadRequestException(ErrorMessage.CLUSTER_NODE_NOT_FOUND)
    }

    return this.deserializeNode(node)
  }

  // TODO: add documentation, and caching the result
  async describeNodesOverview(
    user: CurrentUserInterface,
  ): Promise<Array<NodeCardOverviewEntity>> {
    const containerNodes = await this.prisma.containerNode.findMany({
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
      select: {
        containerId: true,
        resourceType: true,
      },
    })

    const countNodes = containerNodes.length
    const countClusters = containerNodes.filter(
      (value, index, self) =>
        index === self.findIndex((i) => i.containerId === value.containerId),
    ).length

    const countSpot = containerNodes.filter(
      (item) => item?.resourceType?.name === ResourceTypeEnum.CE_SPOT_INSTANCE,
    ).length

    const countReserved = containerNodes.filter(
      (item) =>
        item?.resourceType?.name === ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ).length

    const countOnDemand = containerNodes.length - countSpot - countReserved

    const totalNodes: NodeCardOverviewEntity = {
      label: TitleNodeCardOverview.TOTAL_NODES,
      displayName: DisplayNameNodeCardOverview.TOTAL_NODES,
      value: countNodes,
    }

    const acrossClusters: NodeCardOverviewEntity = {
      label: TitleNodeCardOverview.ACROSS_CLUSTERS,
      displayName: DisplayNameNodeCardOverview.ACROSS_CLUSTERS,
      value: countClusters,
    }

    const onDemand: NodeCardOverviewEntity = {
      label: TitleNodeCardOverview.TOTAL_ON_DEMAND,
      displayName: DisplayNameNodeCardOverview.TOTAL_ON_DEMAND,
      value: countOnDemand,
    }

    const spot: NodeCardOverviewEntity = {
      label: TitleNodeCardOverview.TOTAL_SPOT,
      displayName: DisplayNameNodeCardOverview.TOTAL_SPOT,
      value: countSpot,
    }

    const reserved: NodeCardOverviewEntity = {
      label: TitleNodeCardOverview.TOTAL_RESERVED,
      displayName: DisplayNameNodeCardOverview.TOTAL_RESERVED,
      value: countReserved,
    }

    return [totalNodes, acrossClusters, onDemand, spot, reserved]
  }

  // TODO: need update sub query
  async describeNodesTopSpend(
    user: CurrentUserInterface,
    describeNodesTopSpendArgs: DescribeNodesTopSpendArgs,
  ): Promise<Array<NodeTopSpendEntity>> {
    const { numberOfNodes } = describeNodesTopSpendArgs
    const { orgId } = user

    // Get all node by org id
    const nodes = await this.prisma.containerNode.findMany({
      where: {
        container: {
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
          isDeleted: false,
        },
        isDeleted: false,
      },
      select: { cloudId: true, name: true },
    })

    const firstDayOfThisMonth = moment()
      .startOf('month')
      .format(DATE_FORMAT.DATE)
    const cloudIds = nodes.map((i) => i.cloudId)
    // get cost of all top node
    const costs = await this.prisma.costMonthly.groupBy({
      by: ['cloudId'],
      where: {
        jobInfo: {
          integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        },
        date: new Date(firstDayOfThisMonth),
        cloudId: { in: cloudIds, mode: 'insensitive' },
      },
      _sum: {
        amountInUsd: true,
      },
      orderBy: {
        _sum: { amountInUsd: 'desc' },
      },
      take: numberOfNodes,
    })

    const cloudIdMapNodeName = nodes.reduce(
      (a, v) => ({ ...a, [v.cloudId.toLocaleLowerCase()]: v.name }),
      {},
    )
    const nodeList: NodeTopSpendEntity[] = costs.map((i) => ({
      name: cloudIdMapNodeName[i.cloudId.toLocaleLowerCase()],
      cost: i._sum.amountInUsd,
    }))

    const topNodeCloudIds = costs.map((i) => i.cloudId.toLocaleLowerCase())
    const otherCloudIds = cloudIds.filter(
      (i) => !topNodeCloudIds.includes(i.toLocaleLowerCase()),
    )
    // get cost of all other node
    const aggregations = await this.prisma.costMonthly.aggregate({
      _sum: { amountInUsd: true },
      where: {
        cloudId: { in: otherCloudIds, mode: 'insensitive' },
        date: new Date(firstDayOfThisMonth),
      },
    })

    const otherNodes: NodeTopSpendEntity = {
      name: 'Others',
      cost: aggregations._sum.amountInUsd,
    }

    return otherNodes.cost ? [...nodeList, otherNodes] : nodeList
  }

  async getMonthToDateCost(node: ClusterNodeEntity) {
    // Check provider
    switch (node.provider) {
      case CloudProvider.AWS:
        return this.getMonthToDateCostAWS(node)
      case CloudProvider.AZURE:
        return this.getMonthToDateCostAzure(node)
      case CloudProvider.GCP:
        return this.getMonthToDateCostGCP(node)
      default:
        this.logger.error(`Provider ${node.provider} not supported`)
        return undefined
    }
  }

  async getMonthlyAverageCost(
    node: ClusterNodeEntity,
    averageMonthlyCostArgs: AverageMonthlyCostArgs,
  ): Promise<number> {
    const { period } = averageMonthlyCostArgs

    const provider =
      node.provider || node.container.resourceData.jobInfo.integration.provider

    // Check provider
    switch (provider) {
      case CloudProvider.AWS:
        return this.getMonthlyAverageCostAWS(node, period)
      case CloudProvider.AZURE:
        return this.getMonthlyAverageCostAzure(node, period)
      case CloudProvider.GCP:
        return this.getMonthlyAverageCostGCP(node, period)
      default:
        this.logger.error(`Provider ${node.provider} not supported`)
        return undefined
    }
  }

  // TODO: update sub-query
  async describeOverviewNodeCost(
    user: CurrentUserInterface,
    provider: CustomCloudProvider,
  ): Promise<NodeCostOverviewEntity[]> {
    const { orgId } = user

    const cloudProvider = CloudProvider[provider] || undefined
    const nodes = await this.prisma.containerNode.findMany({
      where: {
        isDeleted: false,
        container: {
          resourceData: {
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                provider: cloudProvider,
                isDeleted: false,
              },
            },
          },
        },
      },
      select: {
        cloudId: true,
        container: { select: { resourceData: { select: { cloudId: true } } } },
        resourceType: { select: { name: true } },
      },
    })

    const onDemainNodes = nodes.filter(
      (i) =>
        ![
          ResourceTypeEnum.CE_SPOT_INSTANCE,
          ResourceTypeEnum.CE_RESERVED_INSTANCE,
        ].includes(i.resourceType.name),
    )

    const spotNodes = nodes.filter(
      (i) => i.resourceType.name === ResourceTypeEnum.CE_SPOT_INSTANCE,
    )

    const reservedNodes = nodes.filter(
      (i) => i.resourceType.name === ResourceTypeEnum.CE_RESERVED_INSTANCE,
    )

    const dto: CostTrendChartNodesQueryDto = {
      startDate: moment.utc().startOf('month').toDate(),
      endDate: moment.utc().endOf('month').toDate(),
      type: TrendChartTypeEnum.MONTHLY,
    }

    const nodesOnDemand = await this.costUsageByNodes(user, dto, onDemainNodes)
    const nodesSpot = await this.costUsageByNodes(user, dto, spotNodes)
    const nodesReserved = await this.costUsageByNodes(user, dto, reservedNodes)

    const costOnDemain: NodeCostOverviewEntity = {
      label: TitleNodeCostOverview.COST_ON_DEMAND,
      displayName: DisplayNameNodeCostOverview.COST_ON_DEMAND,
      value: nodesOnDemand[0]?.cost || 0,
    }

    const costSpot: NodeCostOverviewEntity = {
      label: TitleNodeCostOverview.COST_SPOT,
      displayName: DisplayNameNodeCostOverview.COST_SPOT,
      value: nodesSpot[0]?.cost || 0,
    }

    const costReserved: NodeCostOverviewEntity = {
      label: TitleNodeCostOverview.COST_RESERVED,
      displayName: DisplayNameNodeCostOverview.COST_RESERVED,
      value: nodesReserved[0]?.cost || 0,
    }

    return [costOnDemain, costSpot, costReserved]
  }

  // TODO: add documentation
  private buildFindManyClusterNodesArgs(
    user: CurrentUserInterface,
    describeClusterNodesArgs: DescribeClusterNodesArgs,
  ): Prisma.ContainerNodeFindManyArgs {
    const { cursor, take, skip, containerIds, filter } =
      describeClusterNodesArgs

    const where: Prisma.ContainerNodeWhereInput = {
      AND: [
        {
          isDeleted: false,
          container: {
            id: containerIds?.length > 0 ? { in: containerIds } : undefined,
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: IntegrationUtils.getPrismaOrgIdQueryInput(
                  user.orgId,
                ),
                resourceType: {
                  name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
                },
              },
            },
          },
        },
        ...PrismaUtils.buildFilterQueryForContainerNode(filter),
      ],
    }

    return {
      where,
      include: this.containerNodeInclude,
      orderBy: { createdAt: 'desc' }, // TODO: add orderBy
      cursor: cursor ? cursor : undefined,
      take: take ? take : PaginationConstant.DEFAULT_TAKE,
      skip: skip ? skip : PaginationConstant.DEFAULT_SKIP,
    }
  }

  private deserializeNode(node: ContainerNode | any): ClusterNodeEntity {
    const provider =
      node.container?.resourceData?.jobInfo?.integration?.provider
    switch (provider) {
      case CloudProvider.AWS:
        return this.describeAWSNode(node)
      case CloudProvider.AZURE:
        return this.describeAzureNode(node)
      case CloudProvider.GCP:
        return this.describeGCPNode(node)
      default:
        this.logger.error(
          `Provider ${provider} is not supported for describe node`,
        )
    }
  }

  private describeAWSNode(node: ContainerNode | any): ClusterNodeEntity {
    const { _count, ...rest } = node
    const tags = node.variant?.Tags?.map((tag) => `${tag.Key}: ${tag.Value}`)
    const resourceTypeDisplayName =
      ContainerNodeUtils.getPricingModelByNodeType(node.resourceType?.name)
    node.resourceType['displayName'] = resourceTypeDisplayName

    const ipAddresses: ContainerNodeIpAddress[] =
      node.variant?.NetworkInterfaces?.map((ni) => {
        const networkInterfaceId = ni.NetworkInterfaceId
        const primaryPrivateIpAddress = ni.PrivateIpAddresses?.find(
          (pia) => pia.Primary,
        )

        return {
          ipAddress: primaryPrivateIpAddress.PrivateIpAddress,
          type: 'private',
          networkInterfaceId,
        }
      })

    const details: Array<AssetDetailInterface> = this.generateNodeDetail({
      id: node.id,
      cloudId: node.cloudId,
      manageBy: node.container?.type,
      instanceType: node.variant?.InstanceType,
      containerPod: _count.containerPod,
      containerName: undefined,
      pvCount: undefined,
      container: {
        id: node.container?.id,
        name: node.container?.name,
        count: undefined,
      },
      resourceType: resourceTypeDisplayName,
      regionId: node.container?.resourceData?.regionId,
      createdAt: node.createdAt,
    })
    const status = node.variant?.status
    return {
      ...rest,
      accruedCost: node.accruedCost,
      cloudId: node.cloudId,
      container: node.container,
      details,
      id: node.id,
      isDeleted: node.isDeleted,
      name: node.name,
      provider: node?.container?.resourceData?.jobInfo?.integration?.provider,
      resourceState: status,
      resourceType: node.resourceType,
      tags,
      numberOfPods: _count.containerPod,
      instanceType: node.variant?.InstanceType,
      ipAddresses,
    }
  }

  private describeAzureNode(node: any) {
    const { _count, ...rest } = node
    const tags = node.variant?.Tags?.map((tag) => `${tag.Key}: ${tag.Value}`)
    const resourceTypeDisplayName =
      ContainerNodeUtils.getPricingModelByNodeType(node.resourceType?.name)
    const ipAddresses: ContainerNodeIpAddress[] =
      node.variant?.status?.addresses
        ?.filter((ni) => ni.type != 'Hostname')
        .map((ni) => {
          return {
            ipAddress: ni.address,
            type: ni.type == 'InternalIP' ? 'private' : 'public',
          }
        })
    node.resourceType['displayName'] = resourceTypeDisplayName
    const details: Array<AssetDetailInterface> = this.generateNodeDetail({
      id: node.id,
      cloudId: node.cloudId,
      manageBy: node.container?.type,
      instanceType:
        node.variant?.metadata?.labels?.['beta.kubernetes.io/instance-type'],
      containerPod: _count.containerPod,
      containerName: undefined,
      pvCount: undefined,
      container: {
        id: node.container?.id,
        name: node.container?.name,
        count: undefined,
      },
      resourceType: resourceTypeDisplayName,
      regionId: node.container?.resourceData?.regionId,
      createdAt: node.createdAt,
    })
    return {
      ...rest,
      accruedCost: node.accruedCost,
      cloudId: node.cloudId,
      container: node.container,
      details,
      id: node.id,
      isDeleted: node.isDeleted,
      name: node.name,
      provider: node?.container?.resourceData?.jobInfo?.integration?.provider,
      resourceState: node.status,
      resourceType: node.resourceType,
      tags,
      numberOfPods: _count.containerPod,
      instanceType:
        node.variant?.metadata?.labels?.['beta.kubernetes.io/instance-type'],
      ipAddresses,
    }
  }

  private describeGCPNode(node: any) {
    const { _count, ...rest } = node
    const tags = node.variant?.tags?.items
    const [, machineType] = node.variant.machineType.split(/machineTypes\//)
    const resourceTypeDisplayName =
      ContainerNodeUtils.getPricingModelByNodeType(node.resourceType?.name)
    node.resourceType['displayName'] = resourceTypeDisplayName
    const details: Array<AssetDetailInterface> = this.generateNodeDetail({
      id: node.id,
      cloudId: node.cloudId,
      manageBy: node.container?.type,
      instanceType: machineType,
      containerPod: _count.containerPod,
      containerName: undefined,
      pvCount: undefined,
      container: {
        id: node.container?.id,
        name: node.container?.name,
        count: undefined,
      },
      resourceType: resourceTypeDisplayName,
      regionId: node.container?.resourceData?.regionId,
      createdAt: node.createdAt,
    })
    const ipAddresses: ContainerNodeIpAddress[] =
      node.variant?.networkInterfaces?.map((ni) => {
        const networkInterfaceId = _.last(ni.network.split('/'))
        return {
          ipAddress: ni.networkIP,
          type: 'private', // TODO: Need to re-validate
          networkInterfaceId,
        }
      })
    const status = node.variant?.status
    return {
      ...rest,
      accruedCost: node.accruedCost,
      cloudId: node.cloudId,
      container: node.container,
      details,
      id: node.id,
      isDeleted: node.isDeleted,
      name: node.name,
      provider: node?.container?.resourceData?.jobInfo?.integration?.provider,
      resourceState: status,
      resourceType: node.resourceType,
      tags,
      numberOfPods: _count.containerPod,
      instanceType: machineType,
      ipAddresses,
    }
  }

  private generateNodeDetail(
    nodeData: NodeDetails,
  ): Array<AssetDetailInterface> {
    // Input
    // {
    //   id: string
    //   manageBy: string
    //   instanceType: string
    //   containerPod: string
    //   containerName: string
    //   pvCount: string
    //   container: {
    //     id: number
    //     name: string
    //     count: number
    //   }
    //   resourceType: string
    //   regionId: string
    //   createdAt: string
    // }
    return [
      {
        order: 1,
        title: 'Node ID',
        value: nodeData.cloudId,
        key: 'id',
      },
      {
        order: 2,
        title: 'Manage By',
        value: nodeData.manageBy,
        key: 'manageBy',
      },
      {
        order: 3,
        title: 'Instance Type',
        value: nodeData.instanceType,
        key: 'instanceType',
      },
      {
        order: 4,
        title: 'Pod Count',
        value: nodeData.containerPod,
        key: 'containerPod',
      },
      {
        order: 5,
        title: 'Container Count',
        value: nodeData.container?.count, // TODO:
        key: 'containerCount',
      },
      {
        order: 7,
        title: 'PV Count',
        value: nodeData.pvCount, // TODO: add pv count
        key: 'pvCount',
      },
      {
        order: 8,
        title: 'Cluster',
        value: nodeData.container?.name,
        key: 'clusterName',
        resourceId: nodeData.container?.id,
      },
      {
        order: 9,
        title: 'Pricing Model',
        value: nodeData.resourceType,
        key: 'pricingModel',
      },
      {
        order: 10,
        title: 'Region',
        value: nodeData.regionId,
        key: 'region',
      },
      {
        order: 11,
        title: 'Created On',
        value: nodeData.createdAt,
        key: 'createdAt',
      },
    ]
  }

  private async getMonthToDateCostThroughResourceDataCost(
    node: ClusterNodeEntity,
  ): Promise<number> {
    // get first day of this month
    const firstDayOfThisMonth = moment()
      .startOf('month')
      .format(DATE_FORMAT.DATE)

    const { cloudId } = node

    try {
      const mtdCost = await this.prisma.costMonthly.findFirst({
        where: {
          cloudId,
          date: new Date(firstDayOfThisMonth),
          jobInfo: {
            integration: {
              id: node.container.resourceData.jobInfo.integration.id,
            },
          },
        },
        select: {
          amountInUsd: true,
        },
      })

      return mtdCost?.amountInUsd
    } catch (e) {
      this.logger.error(e)
      return undefined
    }
  }

  private getMonthToDateCostAWS(node: ClusterNodeEntity) {
    return this.getMonthToDateCostThroughResourceDataCost(node)
  }

  private getMonthToDateCostGCP(node: ClusterNodeEntity) {
    return this.getMonthToDateCostThroughResourceDataCost(node)
  }

  private getMonthToDateCostAzure(node: ClusterNodeEntity) {
    return this.getMonthToDateCostThroughResourceDataCost(node)
  }

  private getMonthlyAverageCostAWS(node: ClusterNodeEntity, period: number) {
    return this.getMonthlyAverageCostThroughResourceDataCost(node, period)
  }

  private getMonthlyAverageCostAzure(node: ClusterNodeEntity, period: number) {
    return this.getMonthlyAverageCostThroughResourceDataCost(node, period)
  }

  private getMonthlyAverageCostGCP(node: ClusterNodeEntity, period: number) {
    return this.getMonthlyAverageCostThroughResourceDataCost(node, period)
  }

  private async getMonthlyAverageCostThroughResourceDataCost(
    node: ClusterNodeEntity,
    period: number,
  ) {
    const { cloudId } = node

    const lastMonth = moment().subtract(1, 'month')

    // get last N = period
    const lastNMonths = lastMonth.clone().subtract(period, 'months')

    try {
      const averageCost = await this.prisma.costMonthly.aggregate({
        where: {
          cloudId,
          jobInfo: {
            integration: {
              id: node.container.resourceData.jobInfo.integration.id,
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

  async describeNodesUtilizationCards(
    user: CurrentUserInterface,
    resourceDataId?: number,
  ) {
    const { orgId } = user
    const to = moment().utc().toDate()
    // Get first day of this month, if today is 1st day of month, get first day of last month
    let from = moment().startOf('month').toDate()
    if (moment().date() === 1) {
      from = moment().subtract(1, 'month').startOf('month').toDate()
    }

    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const k8sPodsPromise = this.k8sPrisma.k8sPod.aggregate({
      where: {
        k8sCluster: {
          integrationId: {
            in: integrationIds,
          },
          cloudverseId: resourceDataId,
        },
        creationTimestamp: {
          gte: from,
          lte: to,
        },
      },
      _sum: {
        cpuRequests: true,
        memRequests: true,
      },
    })

    const podsUtilizationPromise = this.k8sPrisma.k8sPodUtilization.aggregate({
      where: {
        pod: {
          k8sCluster: {
            cloudverseId: resourceDataId,
            integrationId: {
              in: integrationIds,
            },
          },
        },
        createdAt: {
          gte: from,
          lte: to,
        },
      },
      _sum: {
        cpu: true,
        mem: true,
      },
    })

    const podCostPromise = this.k8sPrisma.k8sPodCost.aggregate({
      where: {
        K8sPod: {
          k8sCluster: {
            cloudverseId: resourceDataId,
            integrationId: {
              in: integrationIds,
            },
          },
          creationTimestamp: {
            gte: from,
            lte: to,
          },
        },
        startTime: {
          gte: from,
          lte: to,
        },
      },
      _sum: {
        cpuCost: true,
        ramCost: true,
      },
    })

    const promiseResult = await Promise.allSettled([
      k8sPodsPromise,
      podsUtilizationPromise,
      podCostPromise,
    ])
    const k8sPods =
      promiseResult[0].status === 'fulfilled'
        ? promiseResult[0].value
        : {
            _sum: {
              cpuRequests: 0,
              memRequests: 0,
            },
          }
    const podsUtilization =
      promiseResult[1].status === 'fulfilled'
        ? promiseResult[1].value
        : {
            _sum: {
              cpu: 0,
              mem: 0,
            },
          }
    const podCost =
      promiseResult[2].status === 'fulfilled'
        ? promiseResult[2].value
        : {
            _sum: {
              cpuCost: 0,
              ramCost: 0,
            },
          }

    const totalMemUtilization =
      Convert.convertMiniValueToGigaByte(podsUtilization._sum.mem) || 0

    const listNodes = await this.getListNodesInOrg(orgId, resourceDataId)

    const resourceIds = await this.getResourcesIdsFromCloudId(
      listNodes.map((node) => node.cloudId),
      orgId,
    )

    const granularity = 'HOURLY'

    // Create redis key to store total cpu utilization
    const redisKey = `org:${orgId}:resource:${
      PerformanceMetricsTypeEnum.CPU_UTILIZATION
    }:${granularity}:overview:${JSON.stringify(resourceIds)}`
    let totalCpuUtilization

    // Get total cpu utilization from redis
    try {
      totalCpuUtilization = await this.redisCacheService.get(redisKey)
    } catch (e) {
      this.logger.warn(`Failed to get redis key ${redisKey}: ${e}`)
    }

    if (!totalCpuUtilization) {
      // If total cpu utilization is not in redis, get it from database
      const totalCpuUtilization =
        await this.resourceMetricsService.getTotalMetricsOfMultipleResources(
          orgId,
          {
            type: PerformanceMetricsTypeEnum.CPU_UTILIZATION,
            granularity,
            cloudIds: listNodes.map((node) => node.cloudId),
            startTime: moment().subtract(1, 'hour').toDate(),
            endTime: moment().toDate(),
          },
        )
      // Set total cpu utilization to redis
      try {
        await this.redisCacheService.set(redisKey, totalCpuUtilization, {
          ttl: DURATION._1_HOUR_S,
        })
      } catch (e) {
        this.logger.warn(`Failed to set redis key ${redisKey}`)
      }
    }

    // cpuCapacity vs memCapacity get from Resource data
    const k8sCapacity = await this.getCapacityK8s(orgId, resourceDataId)
    this.logger.log({
      description: 'k8sCapacity',
      data: k8sCapacity,
    })

    const cpuOverview = {
      cpuCost: podCost?._sum?.cpuCost || 0,
      cpuUtilization: totalCpuUtilization,
      cpuRequested: Convert.convertMiniValueToCpu(k8sPods._sum.cpuRequests),
      cpuProvisioned: k8sCapacity.cpuCapacity,
    }
    const memOverview = {
      memCost: podCost?._sum?.ramCost || 0,
      memUtilization: totalMemUtilization,
      memRequested: Convert.convertMiniValueToGigaByte(
        k8sPods._sum.memRequests,
      ),
      memProvisioned: k8sCapacity.memCapacity,
    }
    return {
      cpuOverview,
      memOverview,
    }
  }

  async getResourcesIdsFromCloudId(cloudIds: string[], orgId: number) {
    const cacheKey = RedisCacheUtils.buildKey(
      'getResourcesIdsFromCloudId',
      orgId,
      cloudIds,
    )

    let listResourceData: any[] = []
    try {
      listResourceData = await this.redisCacheService.get(cacheKey)
    } catch (e) {
      this.logger.warn(`Failed to get redis key ${cacheKey}`)
    }
    if (!listResourceData || !listResourceData.length) {
      listResourceData = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            isDeleted: false,
            cloudId: {
              in: cloudIds,
            },
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
              },
              isDeleted: false,
            },
          },
          select: {
            id: true,
          },
        })
      this.redisCacheService
        .set(cacheKey, listResourceData, {
          ttl: DURATION._1_HOUR_S,
        })
        .catch((e) => {
          this.logger.warn(`Failed to set redis key ${cacheKey}`)
        })
    }
    return listResourceData
  }

  async getListNodesInOrg(orgId: number, resourceDataId?: number) {
    const cacheKey = RedisCacheUtils.buildKey('getListNodesInOrg', orgId)

    let listNodes: any[] = []
    try {
      listNodes = await this.redisCacheService.get(cacheKey)
    } catch (e) {
      this.logger.warn(`Failed to get redis key ${cacheKey}`)
    }
    if (!listNodes || !listNodes.length) {
      listNodes = await this.prisma.containerNode.findMany({
        where: {
          container: {
            resourceDataId: resourceDataId,
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  isDeleted: false,
                },
              },
            },
          },
        },
        select: {
          id: true,
          cloudId: true,
        },
      })
      this.redisCacheService
        .set(cacheKey, listNodes, {
          ttl: DURATION._1_HOUR_S,
        })
        .catch((e) => {
          this.logger.warn(`Failed to set redis key ${cacheKey}`)
        })
    }
    return listNodes
  }

  async getCapacityK8s(
    orgId: number,
    resourceDataId?: number,
  ): Promise<{
    cpuCapacity: number
    memCapacity: number
  }> {
    let cpuCapacity = 0
    let memCapacity = 0
    const nodes = await this.getListNodesInOrg(orgId, resourceDataId)
    const cacheKey = RedisCacheUtils.buildKey(
      'getCapacityK8s',
      orgId,
      nodes.map((node) => node.cloudId),
    )
    const cacheData = await this.redisCacheService.get(cacheKey)
    if (cacheData) {
      return cacheData
    }

    if (nodes?.length) {
      const nodeCloudIds = nodes.map((node) => node.cloudId)
      const nodeResources = await this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            cloudId: {
              in: nodeCloudIds,
            },
            isDeleted: false,
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                isDeleted: false,
              },
            },
          },
          select: {
            variant: true,
            jobInfo: {
              include: {
                integration: {
                  select: {
                    provider: true,
                  },
                },
              },
            },
          },
        })

      const awsResources = nodeResources.filter(
        (resource) =>
          resource.jobInfo.integration.provider === CloudProvider.AWS,
      )

      const gcpResources = nodeResources.filter(
        (resource) =>
          resource.jobInfo.integration.provider === CloudProvider.GCP,
      )

      const azureResources = nodeResources.filter(
        (resource) =>
          resource.jobInfo.integration.provider === CloudProvider.AZURE,
      )

      let awsCapacity = {
        cpuCapacity: 0,
        memCapacity: 0,
      }
      if (awsResources?.length) {
        awsCapacity = await this.getCapacityAwsResources(awsResources)
      }

      let gcpCapacity = {
        cpuCapacity: 0,
        memCapacity: 0,
      }
      if (gcpResources?.length) {
        gcpCapacity = await this.getCapacityGcpResources(gcpResources)
      }

      let azureCapacity = {
        cpuCapacity: 0,
        memCapacity: 0,
      }
      if (azureResources?.length) {
        azureCapacity = await this.getCapacityAzureResources(azureResources)
      }

      cpuCapacity =
        awsCapacity.cpuCapacity +
        gcpCapacity.cpuCapacity +
        azureCapacity.cpuCapacity
      memCapacity =
        awsCapacity.memCapacity +
        gcpCapacity.memCapacity +
        azureCapacity.memCapacity

      this.redisCacheService
        .set(
          cacheKey,
          { cpuCapacity, memCapacity },
          {
            ttl: DURATION._1_HOUR_S,
          },
        )
        .catch((e) => {
          this.logger.warn(`Failed to set redis key ${cacheKey}`)
        })

      this.logger.log({
        description: 'total_cpuCapacity_memCapacity',
        cpuCapacity: cpuCapacity,
        memCapacity: memCapacity,
        awsCpuCapacity: awsCapacity.cpuCapacity,
        gcpCpuCapacity: gcpCapacity.cpuCapacity,
        azureCpuCapacity: azureCapacity.cpuCapacity,
        awsMemCapacity: awsCapacity.memCapacity,
        gcpMemCapacity: gcpCapacity.memCapacity,
        azureMemCapacity: azureCapacity.memCapacity,
      })
    }

    return {
      cpuCapacity,
      memCapacity,
    }
  }

  async getCapacity(params: { provider: CloudProvider; arrayType: string[] }) {
    const { provider, arrayType } = params
    const data = await this.prisma.instanceTypeMapping.groupBy({
      by: ['name', 'cpu', 'memory'],
      where: {
        provider,
        name: {
          in: arrayType.filter((type) => type != undefined),
        },
      },
    })

    this.logger.log({
      description: `getCapacity_${provider}`,
      arrayType: arrayType,
      data: data,
    })

    return data
  }

  async getCapacityAwsResources(resources: any[]): Promise<{
    cpuCapacity: number
    memCapacity: number
  }> {
    let cpuCapacity = 0
    let memCapacity = 0
    if (resources?.length) {
      let typeInstance = resources.map((resource) => {
        const { variant }: { variant: any } = resource
        return variant.InstanceType
      })
      typeInstance = _.uniq(typeInstance)

      const capacity = await this.getCapacity({
        provider: CloudProvider.AWS,
        arrayType: typeInstance,
      })

      if (capacity?.length) {
        const capacityMapping = {}
        capacity.forEach((item) => {
          capacityMapping[item.name] = item
        })

        resources.forEach((resource) => {
          const { variant }: { variant: any } = resource
          const typeInstance = variant.InstanceType
          if (capacityMapping[typeInstance]) {
            cpuCapacity += capacityMapping[typeInstance].cpu
            memCapacity += capacityMapping[typeInstance].memory
          }
        })
      }
    }

    return {
      cpuCapacity,
      memCapacity,
    }
  }

  async getCapacityGcpResources(resources: any[]): Promise<{
    cpuCapacity: number
    memCapacity: number
  }> {
    let cpuCapacity = 0
    let memCapacity = 0
    if (resources?.length) {
      let typeInstance = resources.map((resource) => {
        const { variant }: { variant: any } = resource
        const type = variant.machineType.split('/').pop()
        return type
      })
      typeInstance = _.uniq(typeInstance)

      const capacity = await this.getCapacity({
        provider: CloudProvider.GCP,
        arrayType: typeInstance,
      })

      if (capacity?.length) {
        const capacityMapping = {}
        capacity.forEach((item) => {
          capacityMapping[item.name] = item
        })

        resources.forEach((resource) => {
          const { variant }: { variant: any } = resource
          const typeInstance = variant.machineType.split('/').pop()
          if (capacityMapping[typeInstance]) {
            cpuCapacity += capacityMapping[typeInstance].cpu
            memCapacity += capacityMapping[typeInstance].memory
          }
        })
      }
    }

    return {
      cpuCapacity,
      memCapacity,
    }
  }

  async getCapacityAzureResources(resources: any[]): Promise<{
    cpuCapacity: number
    memCapacity: number
  }> {
    let cpuCapacity = 0
    let memCapacity = 0
    if (resources?.length) {
      let typeInstance = resources.map((resource) => {
        const { variant }: { variant: any } = resource
        const type = variant.vmHardwareInfo.name
        return type
      })
      typeInstance = _.uniq(typeInstance)

      const capacity = await this.getCapacity({
        provider: CloudProvider.AZURE,
        arrayType: typeInstance,
      })

      if (capacity?.length) {
        const capacityMapping = {}
        capacity.forEach((item) => {
          capacityMapping[item.name] = item
        })

        resources.forEach((resource) => {
          const { variant }: { variant: any } = resource
          const typeInstance = variant.vmHardwareInfo.name
          if (capacityMapping[typeInstance]) {
            cpuCapacity += capacityMapping[typeInstance].cpu
            memCapacity += capacityMapping[typeInstance].memory
          }
        })
      }
    }

    return {
      cpuCapacity,
      memCapacity,
    }
  }

  async describeNodesUtilizationChart(
    user: CurrentUserInterface,
    describeNodesUtilizationChartArgs: DescribeNodesUtilizationChartArgs,
  ) {
    const { orgId } = user
    const { startDate, endDate, period, nodeId } =
      describeNodesUtilizationChartArgs

    if (moment(startDate).isAfter(endDate)) {
      throw new BadRequestException('Start date must be before end date')
    }

    let nodeInfo
    if (nodeId) {
      const node = await this.prisma.containerNode.findFirst({
        where: {
          id: nodeId,
          isDeleted: false,
          container: {
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              },
            },
          },
        },
        include: {
          container: {
            select: {
              resourceDataId: true,
            },
          },
        },
      })
      if (!node) {
        throw new NotFoundException('Node not found')
      }
      nodeInfo = {
        nodeName: node?.name,
        resourceDataId: node?.container?.resourceDataId,
        clusterNodeName: node?.name,
      }
    }

    switch (period) {
      case 'DAILY': {
        const query = await this.buildQueryGetNodesUtilization(
          orgId,
          'hour',
          24,
          nodeInfo,
        )
        const utilization = await this.transformNodesUtilization(orgId, query)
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
        const query = await this.buildQueryGetNodesUtilization(
          orgId,
          'day',
          7,
          nodeInfo,
        )
        const utilization = await this.transformNodesUtilization(orgId, query)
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
        const query = await this.buildQueryGetNodesUtilization(
          orgId,
          'day',
          30,
          nodeInfo,
        )
        const utilization = await this.transformNodesUtilization(orgId, query)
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
        const query = await this.buildQueryGetNodesCustomUtilization(
          orgId,
          start,
          end,
          nodeInfo,
        )

        const utilization = await this.transformNodesUtilization(orgId, query)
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

  private async buildQueryGetNodesUtilization(
    orgId: number,
    unit = 'hour',
    days: number,
    nodeInfo?: {
      nodeName: string
      resourceDataId: number
      clusterNodeName: string
    },
  ) {
    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const frequency = unit === 'hour' ? Prisma.sql`'hour'` : Prisma.sql`'day'`

    const clusterWhere = nodeInfo?.resourceDataId
      ? Prisma.sql`kc."cloudverseId" = ${nodeInfo.resourceDataId}`
      : Prisma.sql`TRUE`

    const nodeWhere = nodeInfo?.nodeName
      ? Prisma.sql`kn.name = ${nodeInfo.nodeName}`
      : Prisma.sql`TRUE`

    return Prisma.sql`
      SELECT
        AVG(kpu.cpu) AS cpu,
        AVG(kpu.mem) AS mem,
        DATE_TRUNC(${frequency}, kpu."createdAt") AS date
      FROM
        k8s_external_endpoint."K8sPodUtilization" kpu
      LEFT JOIN
        k8s_external_endpoint."K8sPod" kp ON kp.id = kpu."k8sPodId"
      LEFT JOIN
        k8s_external_endpoint."K8sCluster" kc ON kc.id = kp."clusterId"
      LEFT JOIN
        k8s_external_endpoint."K8sNode" kn ON kn.id = kp."nodeId"
      WHERE
        (kc."orgId" = ${orgId} OR kc."integrationId" IN (${Prisma.join(integrationIds)}))
        AND ${clusterWhere}
        AND ${nodeWhere}
      GROUP BY
        DATE_TRUNC(${frequency}, kpu."createdAt")
      ORDER BY
        date DESC
      LIMIT
        ${days};
    `
  }

  private async buildQueryGetNodesCustomUtilization(
    orgId: number,
    startDate: string,
    endDate: string,
    nodeInfo?: {
      nodeName: string
      resourceDataId: number
      clusterNodeName: string
    },
  ) {
    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const clusterWhere = nodeInfo?.resourceDataId
      ? Prisma.sql`kc."cloudverseId" = ${nodeInfo.resourceDataId}`
      : Prisma.sql`TRUE`

    const nodeWhere = nodeInfo?.nodeName
      ? Prisma.sql`kn.name = ${nodeInfo.nodeName}`
      : Prisma.sql`TRUE`

    return Prisma.sql`
      SELECT
        AVG(kpu.cpu) AS cpu,
        AVG(kpu.mem) AS mem,
        DATE_TRUNC('day', kpu."createdAt") AS date
      FROM
        k8s_external_endpoint."K8sPodUtilization" kpu
      LEFT JOIN
        k8s_external_endpoint."K8sPod" kp ON kp.id = kpu."k8sPodId"
      LEFT JOIN
        k8s_external_endpoint."K8sCluster" kc ON kc.id = kp."clusterId"
      LEFT JOIN
        k8s_external_endpoint."K8sNode" kn ON kn.id = kp."nodeId"
      WHERE
        (kc."orgId" = ${orgId} OR kc."integrationId" IN (${Prisma.join(integrationIds)}))
        AND ${clusterWhere}
        AND ${nodeWhere}
        AND kpu."createdAt" BETWEEN CAST(${startDate} AS TIMESTAMP) AND CAST(${endDate} AS TIMESTAMP)
      GROUP BY
        DATE_TRUNC('day', kpu."createdAt")
      ORDER BY
        date DESC;
    `
  }

  private async transformNodesUtilization(orgId: number, query: Prisma.Sql) {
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

  async getNodesDB(user: CurrentUserInterface): Promise<any[]> {
    return this.prisma.containerNode.findMany({
      where: {
        isDeleted: false,
        container: {
          resourceData: {
            jobInfo: {
              integration: {
                ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
                isDeleted: false,
              },
            },
          },
        },
      },
      select: {
        cloudId: true,
        container: { select: { resourceData: { select: { cloudId: true } } } },
        resourceType: { select: { name: true } },
      },
    })
  }

  async getCostTrendChartNodes(
    user: CurrentUserInterface,
    dto: CostTrendChartNodesQueryDto,
  ) {
    const nodesDB = await this.getNodesDB(user)
    const nodesOnDemand = nodesDB.filter((node) => {
      return node.resourceType.name === ResourceTypeEnum.CE_INSTANCE
    })

    const nodesSpot = nodesDB.filter(
      (node) => node.resourceType.name === ResourceTypeEnum.CE_SPOT_INSTANCE,
    )

    const nodesReservedInstance = nodesDB.filter(
      (node) =>
        node.resourceType.name === ResourceTypeEnum.CE_RESERVED_INSTANCE,
    )

    const podsOnDemand = await this.costUsageByNodes(user, dto, nodesOnDemand)
    const podsSpot = await this.costUsageByNodes(user, dto, nodesSpot)
    const podsReservedInstance = await this.costUsageByNodes(
      user,
      dto,
      nodesReservedInstance,
    )

    return [
      {
        name: DisplayNameNodeCostOverview.COST_ON_DEMAND,
        data: podsOnDemand,
      },
      {
        name: DisplayNameNodeCostOverview.COST_SPOT,
        data: podsSpot,
      },
      {
        name: DisplayNameNodeCostOverview.COST_RESERVED,
        data: podsReservedInstance,
      },
    ]
  }

  private async costUsageByNodes(
    user: CurrentUserInterface,
    dto: CostTrendChartNodesQueryDto,
    nodes,
  ) {
    let nodesData = []
    const cloudIds = nodes.map((i) => i.cloudId)
    const { startDate, endDate, type } = dto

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

    if (cost.length) {
      let data = []
      switch (type) {
        case TrendChartTypeEnum.DAILY:
          data = this.costTrendChartGroupByDaily(cost)
          break
        case TrendChartTypeEnum.WEEKLY:
          data = this.costTrendChartGroupByWeekly(cost)
          break
        case TrendChartTypeEnum.MONTHLY:
          data = this.costTrendChartGroupByMonthly(cost)
          break
        default:
          data = []
          break
      }
      data = data.map((item) => {
        item.date = moment(item.date).toISOString()
        return item
      })
      nodesData = [...nodesData, ...data]
    }

    if (nodesData.length) {
      const dateMapping = {}
      nodesData.forEach((item) => {
        if (!dateMapping[item.date]) {
          dateMapping[item.date] = {
            date: item.date,
            cost: 0,
          }
        }

        dateMapping[item.date].cost += item.cost
      })

      nodesData = Object.values(dateMapping)
      nodesData = _.sortBy(nodesData, (item) => {
        return new Date(item.date).getTime()
      })
    }

    return nodesData
  }

  private costTrendChartGroupByDaily(values): any[] {
    return values.map((i) => {
      const label = moment(i.startDate).format(DATE_FORMAT.DATE)
      return { date: label, cost: i._sum.amountInUsd }
    })
  }

  private costTrendChartGroupByWeekly(values) {
    const results = {}
    const cost = this.costTrendChartGroupByDaily(values)

    for (const i of cost) {
      const key = moment(i.date).startOf('week').format(DATE_FORMAT.DATE)
      if (!(key in results)) {
        results[key] = { date: key, cost: i.cost }
      } else {
        results[key].cost += i.cost
      }
    }

    return Object.values(results)
  }

  private costTrendChartGroupByMonthly(values) {
    const results = {}
    const cost = this.costTrendChartGroupByDaily(values)

    for (const i of cost) {
      const key = moment(i.date).startOf('month').format(DATE_FORMAT.DATE)
      if (!(key in results)) {
        results[key] = { date: key, cost: i.cost }
      } else {
        results[key].cost += i.cost
      }
    }

    return Object.values(results)
  }

  async getNodePotentialSavings(
    user: CurrentUserInterface,
    node: ClusterNodeEntity,
  ): Promise<number> {
    // agggregate node recommendation savings & return number
    const { container } = node
    // calculate potential savings
    const provider = container.resourceData.jobInfo.integration.provider
    const integrationId = container.resourceData.jobInfo.integration.id

    switch (provider) {
      case 'AWS':
      case 'GCP':
      case 'AZURE': {
        const resourceData = await this.prisma.resourceData.findFirst({
          where: {
            cloudId: node.cloudId,
            isDeleted: false,
            jobInfo: {
              integrationId,
            },
          },
        })
        if (!resourceData) {
          this.logger.error(
            `[${provider}][${integrationId}][Cluster: ${container.id}][Node ${node.id}] Resource data not found`,
          )
          throw new BadRequestException(ErrorMessage.CLUSTER_NODE_NOT_FOUND)
        }

        const where: Prisma.RecommendationWhereInput = {
          AND: {
            resourceDataId: resourceData.id,
            jobInfo: {
              integration: {
                id: integrationId ?? undefined,
                ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
                isDeleted: false,
              },
            },
            isDeleted: false,
            state: { not: RecommendationState.DISMISSED },
            AND: resourceData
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
                            ...IntegrationUtils.getPrismaOrgIdQueryInput(
                              user.orgId,
                            ),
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
        return totalSavingAggregated._sum.potentialSaving
      }
      default:
        this.logger.warn(`[${provider}] Provider is not supported yet.`)
        return 0
    }
  }
}
