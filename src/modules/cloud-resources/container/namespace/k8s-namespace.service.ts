import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Integration, Prisma, ResourceData } from '@prisma/client'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AzureContainerNamespaceService } from './azure/azure.namespace.service'
import { PaginationConstant } from '../../../../common/constants/pagination.constant'
import { CurrentUserInterface } from '../../../../common/interfaces/current-user.interface'
import { IPaginatedType } from '../../../../common/abstractions/paginated.abstraction'
import { DescribeClusterNamespacesArgs } from '../k8s-cluster/args/describe-cluster-namespaces.args'
import { ClusterNamespaceEntity } from '../k8s-cluster/entities/cluster-namespace.entity'
import { PaginationUtils } from '../../../../common/pagination/pagination.utils'
import { GcpContainerNamespaceService } from './gcp/gcp.namespace.service'
import { AWSContainerNamespaceService } from './aws/aws.namespace.service'
import { K8sPrismaService } from '@modules/prisma/k8s.prisma.service'
import moment from 'moment'
import { CostTrendChartNameSpaceQueryDto } from './args/cost-trend-chart-namespace.args'
import { TrendChartTypeEnum } from '@common/enums/trend-chart.enum'
import { AssetDetailInterface } from '@common/interfaces/asset-detail.interface'
import { DescribeNamespaceArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-namespace.args'
import { OrderDirection } from '@common/graphql/order/order-direction'
import Convert from '@utils/convert.utils'
import { DescribeNameSpaceUtilizationChartArgs } from './args/describe-namespaces-utilization-chart.args'
import { TagType } from '../../../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { TagCreateManyInput } from '../../../../@generated/prisma-nestjs-graphql/tag/tag-create-many.input'
import LabelMappingTransform from '../../../../common/transforms/label-mapping.transform'
import { ContainerType } from '@common/enums/container.enum'
import { IntegrationUtils, PrismaUtils } from '@utils'
import { DATE_FORMAT } from '@common/constants/time.constant'

@Injectable()
export class K8sNamespaceService {
  private logger = new Logger(K8sNamespaceService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly k8sPrisma: K8sPrismaService,
    private readonly azureContainerNamespaceService: AzureContainerNamespaceService,
    private readonly gcpContainerNamespaceService: GcpContainerNamespaceService,
    private readonly awsContainerNamespaceService: AWSContainerNamespaceService,
  ) {}

  // TODO: add documentation
  async describeClusterNamespaces(
    user: CurrentUserInterface,
    describeClusterNamespacesArgs: DescribeClusterNamespacesArgs = {},
  ): Promise<IPaginatedType<ClusterNamespaceEntity>> {
    const query = this.buildFindManyClusterNamespacesArgs(
      user,
      describeClusterNamespacesArgs,
    )
    let nameSpaces = await this.prisma.containerNamespace.findMany(query)
    const nameSpacesName = nameSpaces.map((item) => item.name)
    const nameSpacesCost = await this.getCostNameSpacesFromAgent(
      user.orgId,
      nameSpacesName,
    )

    nameSpaces = nameSpaces.map((namespace) => {
      const cost =
        nameSpacesCost.find((item) => item.name === namespace.name) || {}
      const { containerPod, container } = namespace as any
      const nodes = {}
      const pods = []
      containerPod.forEach((p) => {
        const { containerNode } = p
        if (containerNode) {
          nodes[containerNode.id] = {
            id: containerNode?.id,
            name: containerNode?.name,
            cloudId: containerNode?.cloudId,
          }
        }

        pods.push({
          id: p.id,
          name: p.name,
          cloudId: p.cloudId,
        })
      })

      return {
        ...namespace,
        cluster: { ...container?.resourceData },
        nodes: Object.values(nodes) || [],
        pods: Object.values(pods) || [],
        isAgent: false,
        ...cost,
      }
    })
    return PaginationUtils.buildPaginated(
      this.prisma.containerNamespace,
      nameSpaces,
      query,
    )
  }

  async getCostNameSpacesFromAgent(
    orgId: number,
    nameSpacesName: string[],
  ): Promise<any> {
    if (nameSpacesName?.length) {
      const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
        orgId,
        this.prisma,
      )

      const nameSpaces = await this.k8sPrisma.k8sNamespace.findMany({
        where: {
          name: {
            in: nameSpacesName,
          },
          k8sCluster: {
            OR: [{ orgId }, { integrationId: { in: integrationIds } }],
          },
        },
      })

      if (nameSpaces.length) {
        const nameSpaceIds = nameSpaces.map((item) => item.id)
        const costNameSpaces = await this.totalCostNameSpacesUpToMonth(
          nameSpaceIds,
        )
        const nameSpacesCost = nameSpaces.map((nameSpace) => {
          const nameSpaceCost = costNameSpaces.find(
            (item) => item.namespaceId === nameSpace.id,
          )
          return {
            name: nameSpace.name,
            isAgent: true,
            totalCost: nameSpaceCost?._sum?.totalCost || 0,
            cpuCost: nameSpaceCost?._avg?.cpuCost || 0,
            ramCost: nameSpaceCost?._avg?.ramCost || 0,
          }
        })
        return nameSpacesCost
      }
    }

    return []
  }

  async getNamespacesFromAgent(
    orgId: number,
    nameSpacesName: string[],
  ): Promise<any> {
    const nameSpaces = await this.k8sPrisma.k8sNamespace.findMany({
      where: {
        name: {
          in: nameSpacesName,
        },
        k8sCluster: {
          orgId,
        },
      },
    })
    return nameSpaces
  }

  async syncLabels(orgId) {
    // Get all pods from db base on orgId
    const namespaces = await this.prisma.containerNamespace.findMany({
      where: {
        container: {
          resourceData: {
            jobInfo: {
              integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
        },
      },
      select: {
        id: true,
        name: true,
      },
    })
    const listNamespaceFromAgent = await this.getNamespacesFromAgent(
      orgId,
      namespaces.map((item) => item.name),
    )

    const listTagsToSaveToDB = [] as TagCreateManyInput[]
    for (const namespace of listNamespaceFromAgent) {
      if (namespace.labels) {
        for (const key of Object.keys(namespace.labels)) {
          listTagsToSaveToDB.push({
            orgId: orgId,
            key: key,
            value: namespace.labels[key],
            type: TagType.AUTO_DISCOVERY,
          })
        }
      }
    }
    await this.prisma.tag.createMany({
      data: listTagsToSaveToDB,
      skipDuplicates: true,
    })

    const tagData = await this.prisma.tag.findMany({
      where: {
        orgId: orgId,
        type: TagType.AUTO_DISCOVERY,
      },
    })

    const mappedNamespaces = namespaces.map((namespace) => {
      const nameSpaceFromAgent =
        listNamespaceFromAgent.find((item) => item.name === namespace.name) ||
        {}
      return {
        ...namespace,
        labels: nameSpaceFromAgent.labels,
      }
    })

    const labelMapping = LabelMappingTransform(
      mappedNamespaces.filter((item) => item.labels),
      tagData,
    )
    try {
      await this.prisma.labelMapping.createMany({
        data: labelMapping,
        skipDuplicates: true,
      })
    } catch (e) {
      this.logger.warn(
        `Failed to sync Labels: ${e}, stack: ${JSON.stringify(e.stack)}`,
      )
    }
  }

  async totalCostNameSpacesUpToMonth(nameSpaceIds: number[]) {
    const startTime = moment().startOf('month').toDate()
    const endTime = moment().utc().endOf('date').toDate()
    const totalcost = await this.k8sPrisma.k8sNamespaceCost.groupBy({
      by: ['namespaceId'],
      _sum: {
        totalCost: true,
      },
      _avg: {
        cpuCost: true,
        ramCost: true,
      },
      where: {
        namespaceId: {
          in: nameSpaceIds,
        },
        startTime: {
          gte: startTime,
          lte: endTime,
        },
      },
    })

    return totalcost
  }

  async describeNamespace(user: CurrentUserInterface, namespaceId: number) {
    const namespace = await this.prisma.containerNamespace.findFirst({
      where: {
        id: namespaceId,
        isDeleted: false,
        container: {
          resourceData: {
            jobInfo: {
              integration: IntegrationUtils.getPrismaOrgIdQueryInput(
                user.orgId,
              ),
            },
          },
        },
      },
      include: {
        container: {
          include: {
            resourceData: {
              select: {
                id: true,
                jobInfo: {
                  select: {
                    integration: {
                      select: {
                        provider: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        _count: {
          select: {
            containerPod: true,
          },
        },
      },
    })
    if (!namespace) {
      throw new NotFoundException('Namespace not found')
    }

    return await this.deserializerNamespace(namespace)
  }

  // TODO: add documentation
  private buildFindManyClusterNamespacesArgs(
    user: CurrentUserInterface,
    describeClusterNamespacesArgs: DescribeClusterNamespacesArgs,
  ): Prisma.ContainerNamespaceFindManyArgs {
    const { cursor, take, skip, containerIds, filter } =
      describeClusterNamespacesArgs
    const where: Prisma.ContainerNamespaceWhereInput = {
      AND: [
        {
          isDeleted: false,
          container: {
            id: containerIds?.length > 0 ? { in: containerIds } : undefined,
            resourceData: {
              jobInfo: {
                integration: IntegrationUtils.getPrismaOrgIdQueryInput(
                  user.orgId,
                ),
              },
            },
          },
        },
        ...PrismaUtils.buildFilterQueryForContainerNamespace(filter),
      ],
    }

    const include: Prisma.ContainerNamespaceInclude = {
      containerPod: {
        select: {
          name: true,
          id: true,
          cloudId: true,
          containerNode: {
            select: {
              id: true,
              name: true,
              cloudId: true,
            },
          },
        },
      },
      container: {
        select: {
          resourceData: {
            select: {
              id: true,
              name: true,
              cloudId: true,
              jobInfo: {
                select: {
                  integration: {
                    select: {
                      provider: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    }
    return {
      where,
      include,
      orderBy: { createdAt: 'desc' }, // TODO: add orderBy
      cursor: cursor ? cursor : undefined,
      take: take ? take : PaginationConstant.DEFAULT_TAKE,
      skip: skip ? skip : PaginationConstant.DEFAULT_SKIP,
    }
  }

  async syncData(integration: Integration, resourceData: Array<ResourceData>) {
    const { provider } = integration
    let dataToSaveToDB = []
    switch (provider) {
      case CloudProvider.AZURE: {
        dataToSaveToDB =
          await this.azureContainerNamespaceService.fetchNamespace(resourceData)
        break
      }
      case CloudProvider.GCP: {
        dataToSaveToDB = await this.gcpContainerNamespaceService.fetchNamespace(
          resourceData,
        )
        break
      }
      case CloudProvider.AWS: {
        dataToSaveToDB = await this.awsContainerNamespaceService.fetchNamespace(
          resourceData,
        )
        break
      }
      default: {
        this.logger.warn(`not sync K8s namespace in ${provider}`)
        return
      }
    }

    // Get all namespaces from db base on containerId
    const listContainerIds = dataToSaveToDB.map((item) => item.containerId)
    const nodesFromDB = await this.prisma.containerNamespace.findMany({
      where: {
        containerId: {
          in: listContainerIds,
        },
        isDeleted: false,
      },
    })
    // Deleted nodes: nodes which are not in list of nodes from cloud but in db
    const deletedNamespaces = nodesFromDB.filter(
      (node) => !dataToSaveToDB.some((n) => n.cloudId === node.cloudId),
    )

    // New nodes: nodes which are in list of nodes from cloud but not in db
    const newNamespaces = dataToSaveToDB.filter(
      (node) => !nodesFromDB.some((n) => n.cloudId === node.cloudId),
    )

    // Update nodes: nodes which are in list of nodes from cloud and in db
    const updatedNamespaces = nodesFromDB.filter((node) =>
      dataToSaveToDB.some((n) => n.cloudId === node.cloudId),
    )

    // Delete namespace
    await this.prisma.containerNamespace.updateMany({
      where: {
        id: {
          in: deletedNamespaces.map((node) => node.id),
        },
      },
      data: {
        isDeleted: true,
      },
    })

    // Create new namespaces
    await this.prisma.containerNamespace.createMany({
      data: newNamespaces,
    })

    // Update namespace
    const updateNodesMapping = {}
    for (const namespace of dataToSaveToDB) {
      updateNodesMapping[namespace.cloudId] = namespace
    }

    // Update namespace
    for (const node of updatedNamespaces) {
      this.prisma.containerNamespace
        .update({
          where: {
            id: node.id,
          },
          data: updateNodesMapping[node.cloudId],
        })
        .catch((e) => {
          this.logger.warn(e)
        })
    }
  }

  async getNameSpacesDB(user: CurrentUserInterface) {
    return await this.prisma.containerNamespace.findMany({
      where: {
        isDeleted: false,
        container: {
          resourceData: {
            jobInfo: {
              integration: IntegrationUtils.getPrismaOrgIdQueryInput(
                user.orgId,
              ),
            },
          },
        },
      },
    })
  }

  async getCostTopNameSpaces(user: CurrentUserInterface) {
    const { orgId } = user
    const nameSpacesDB = await this.getNameSpacesDB(user)
    const nameSpacesName = nameSpacesDB.map((item) => item.name)

    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    if (nameSpacesName?.length) {
      const totalcost = await this.k8sPrisma.k8sNamespaceCost.groupBy({
        by: ['namespaceId'],
        _sum: {
          totalCost: true,
        },
        where: {
          K8sNamespace: {
            name: {
              in: nameSpacesName,
            },
            k8sCluster: {
              OR: [{ orgId }, { integrationId: { in: integrationIds } }],
            },
          },
        },
      })

      if (totalcost?.length) {
        const nameSpaceIds = totalcost.map((item) => item.namespaceId)
        const nameSpaces = (
          await this.k8sPrisma.k8sNamespace.findMany({
            where: {
              id: {
                in: nameSpaceIds,
              },
            },
          })
        ).map((nameSpace) => {
          const costNameSpace = totalcost.find(
            (item) => item.namespaceId === nameSpace.id,
          )
          return {
            name: nameSpace.name,
            totalCost: costNameSpace?._sum?.totalCost || 0,
          }
        })

        nameSpaces.sort((a, b) => b.totalCost - a.totalCost)
        const topNameSpaces = nameSpaces.slice(0, 3)
        if (nameSpaces.length > 3) {
          const restSum = nameSpaces
            .slice(3, nameSpaces.length)
            .reduce((sum, current) => {
              return (sum += current.totalCost)
            }, 0)
          topNameSpaces.push({
            name: 'other',
            totalCost: restSum,
          })
        }

        return topNameSpaces
      }
    }

    return []
  }

  async getCostTrendChartNameSpaces(
    user: CurrentUserInterface,
    dto: CostTrendChartNameSpaceQueryDto,
  ) {
    const { startDate, endDate, type } = dto
    const nameSpacesDB = await this.getNameSpacesDB(user)
    const nameSpacesName = nameSpacesDB.map((item) => item.name)
    if (nameSpacesName?.length) {
      let nameSpaces = []
      const query = Prisma.sql`
        select
          ksn."name",
          ksnc."startTime",
          sum(ksnc."totalCost")
        from
          k8s_external_endpoint.K8sNamespaceCost ksnc
        join k8s_external_endpoint.K8sNamespace ksn on
          ksn.id = ksnc."namespaceId"
        where
          ksn.name in (${Prisma.join(nameSpacesName)})
          and ksnc."startTime" >= ${startDate}
          and ksnc."startTime" <= ${endDate}
        group by
          ksn."name",
          ksnc."startTime"
      `
      const agggregate = await this.k8sPrisma.$queryRaw<
        { name: string; startTime: string; sum: number }[]
      >(query)
      const mapping = {}
      agggregate.forEach((item) => {
        if (!mapping[item.name]) {
          mapping[item.name] = {
            name: item.name,
            K8sNamespaceCost: [],
          }
        }
        mapping[item.name].K8sNamespaceCost.push({
          startTime: item.startTime,
          totalCost: item.sum,
        })
      })
      nameSpaces = Object.values(mapping)

      if (nameSpaces.length) {
        const arrData = []
        nameSpaces.forEach((nameSpace) => {
          let data = []
          switch (type) {
            case TrendChartTypeEnum.HOURLY:
              data = this.costTrendChartGroupByHourly(
                nameSpace.K8sNamespaceCost,
              )
              break
            case TrendChartTypeEnum.WEEKLY:
              data = this.costTrendChartGroupByWeekly(
                nameSpace.K8sNamespaceCost,
              )
              break
            case TrendChartTypeEnum.MONTHLY:
              data = this.costTrendChartGroupByMonthly(
                nameSpace.K8sNamespaceCost,
              )
              break
            default:
              data = this.costTrendChartGroupByDaily(nameSpace.K8sNamespaceCost)
              break
          }
          data = data.map((item) => {
            item.date = moment(item.date).toISOString()
            return item
          })
          const option = {
            name: nameSpace.name,
            data: data,
          }
          arrData.push(option)
        })

        return arrData
      }
    }
    return []
  }

  private costTrendChartGroupByHourly(values): any[] {
    const groupBy = {}
    values.forEach((item: any) => {
      const date = moment(item.startTime).format('YYYY-MM-DD HH')
      if (!groupBy[`${date}`]) {
        groupBy[`${date}`] = []
      }
      item.date = date
      groupBy[`${date}`].push(item)
    })

    const data = []
    const groupByValues = Object.values(groupBy)
    groupByValues.forEach((items: any[]) => {
      if (items?.length) {
        const cost = items.reduce((sum, item) => (sum += item.totalCost), 0)
        const option = {
          date: items[0].date,
          cost: cost,
        }
        data.push(option)
      }
    })
    return data
  }

  private costTrendChartGroupByDaily(values): any[] {
    const groupBy = {}
    values.forEach((item: any) => {
      const date = moment(item.startTime)
        .startOf('date')
        .format(DATE_FORMAT.DATE)
      if (!groupBy[`${date}`]) {
        groupBy[`${date}`] = []
      }
      item.date = date
      groupBy[`${date}`].push(item)
    })

    const data = []
    const groupByValues = Object.values(groupBy)
    groupByValues.forEach((items: any[]) => {
      if (items?.length) {
        const cost = items.reduce((sum, item) => (sum += item.totalCost), 0)
        const option = {
          date: items[0].date,
          cost: cost,
        }
        data.push(option)
      }
    })
    return data
  }

  private costTrendChartGroupByWeekly(values) {
    const daily = this.costTrendChartGroupByDaily(values)
    const data = []
    if (daily?.length) {
      const groupBy = {}
      daily.forEach((item) => {
        const week = moment(item.date).format('WW')
        const year = moment(item.date).format('YYYY')
        if (!groupBy[`${year}-${week}`]) {
          groupBy[`${year}-${week}`] = []
        }
        groupBy[`${year}-${week}`].push(item)
      })

      const groupByValues = Object.values(groupBy)
      groupByValues.forEach((items: any[]) => {
        if (items?.length) {
          const cost = items.reduce((sum, item) => (sum += item.cost), 0)
          const option = {
            date: moment(new Date(items[0].date))
              .startOf('week')
              .format(DATE_FORMAT.DATE),
            cost: cost,
          }

          data.push(option)
        }
      })
    }
    return data
  }

  private costTrendChartGroupByMonthly(values) {
    const data = []
    const daily = this.costTrendChartGroupByDaily(values)
    if (daily?.length) {
      const groupBy = {}
      daily.forEach((item: any) => {
        const month = moment(item.date).format('MM')
        const year = moment(item.date).format('YYYY')
        if (!groupBy[`${year}-${month}`]) {
          groupBy[`${year}-${month}`] = []
        }
        groupBy[`${year}-${month}`].push(item)
      })

      const groupByValues = Object.values(groupBy)
      groupByValues.forEach((items: any[]) => {
        const cost = items.reduce((sum, item) => (sum += item.cost), 0)
        const option = {
          date: moment(items[0].date).startOf('month').format(DATE_FORMAT.DATE),
          cost: cost,
        }
        data.push(option)
      })
    }
    return data
  }

  private async deserializerNamespace(namespace) {
    const provider =
      namespace?.container?.resourceData?.jobInfo?.integration?.provider

    const podCount = namespace?._count?.containerPod

    const details: Array<AssetDetailInterface> = [
      {
        order: 2,
        title: 'Manage By',
        value: namespace?.container?.type,
        key: 'manageBy',
      },
      {
        order: 4,
        title: 'Pod Count',
        value: podCount,
        key: 'podCount',
      },
      {
        order: 9,
        title: 'Created On',
        value: namespace.resourceCreatedTime || namespace.createdAt,
        key: 'createdAt',
      },
    ]

    return {
      ...namespace,
      id: namespace.id,
      name: namespace.name,
      assetType: ContainerType.NAMESPACE,
      details,
      cloudId: namespace.cloudId,
      provider,
      resourceState: namespace.resourceState,
    }
  }

  async describeOverviewNameSpaces(
    user: CurrentUserInterface,
    describeNamespaceArgs: DescribeNamespaceArgs,
  ) {
    const { id } = describeNamespaceArgs
    const { orgId } = user

    const namespace = await this.prisma.containerNamespace.findFirst({
      where: {
        id,
        container: {
          resourceData: {
            jobInfo: {
              integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
        },
      },
      select: {
        id: true,
        name: true,
        containerId: true,
      },
    })
    if (!namespace) {
      throw new NotFoundException('Namespace not found')
    }

    const k8sPods = await this.k8sPrisma.k8sPod.aggregate({
      where: {
        k8sCluster: {
          orgId,
        },
        k8sNamespace: {
          name: namespace.name,
        },
      },
      _sum: {
        cpuRequests: true,
        memRequests: true,
      },
    })

    const podsUtilization = await this.k8sPrisma.k8sPodUtilization.findMany({
      distinct: ['k8sPodId'],
      where: {
        pod: {
          k8sCluster: {
            orgId,
          },
          k8sNamespace: {
            name: namespace.name,
          },
        },
      },
      orderBy: {
        createdAt: OrderDirection.desc,
      },
    })

    const totalMemUtilization = podsUtilization.reduce(
      (sum, item) => (sum += Convert.convertMiniValueToGigaByte(item.mem)),
      0,
    )
    const totalCpuUtilization = podsUtilization.reduce(
      (sum, item) => (sum += Convert.convertMiniValueToCpu(item.cpu)),
      0,
    )

    const cpuOverview = {
      cpuRequested: Convert.convertMiniValueToCpu(k8sPods._sum.cpuRequests),
      cpuUtilization: totalCpuUtilization,
    }

    const memOverview = {
      memRequested: Convert.convertMiniValueToGigaByte(
        k8sPods._sum.memRequests,
      ),
      memUtilization: totalMemUtilization,
    }

    const monthToDateCost = await this.k8sPrisma.k8sNamespaceCost.aggregate({
      where: {
        K8sNamespace: {
          name: namespace.name,
          k8sCluster: {
            orgId,
          },
        },
        createdAt: {
          gte: moment().startOf('month').toDate(),
        },
      },
      _sum: {
        totalCost: true,
      },
    })

    return {
      cpuOverview,
      memOverview,
      monthToDateCost: monthToDateCost._sum.totalCost,
    }
  }

  private async transformNamespacesUtilization(
    orgId: number,
    query: Prisma.Sql,
  ) {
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

  private buildQueryGetNamespacesUtilization(
    orgId: number,
    unit: string = 'hour',
    days: number,
    namespaceInfo?: {
      nameSpaceName: string
      resourceDataId: number
    },
  ) {
    if (namespaceInfo?.nameSpaceName) {
      if (unit == 'hour') {
        return Prisma.sql`
        SELECT AVG("k8s_external_endpoint"."K8sPodUtilization"."cpu")                     AS cpu,
              AVG("k8s_external_endpoint"."K8sPodUtilization"."mem")                     AS mem,
              DATE_TRUNC('hour', "k8s_external_endpoint"."K8sPodUtilization"."createdAt") AS date
        FROM "k8s_external_endpoint"."K8sPodUtilization"
        WHERE ("k8s_external_endpoint"."K8sPodUtilization"."id") IN (SELECT "t0"."id"
                                                                  FROM "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
                                                                  INNER JOIN "k8s_external_endpoint"."K8sPod" AS "j0"
                                                                  ON ("j0"."id") = ("t0"."k8sPodId")
                                                                  LEFT JOIN "k8s_external_endpoint"."K8sNamespace" AS "lj0"
                                                                  ON ("lj0"."id") = ("j0"."namespaceId")
                                                                  WHERE (("j0"."id") IN (SELECT "t1"."id"
                                                                                        FROM "k8s_external_endpoint"."K8sPod" AS "t1"
                                                                                        INNER JOIN "k8s_external_endpoint"."K8sCluster" AS "j1"
                                                                                        ON ("j1"."id") = ("t1"."clusterId")
                                                                                        WHERE "j1"."orgId" = ${orgId}
                                                                                        AND "j1"."cloudverseId" = ${namespaceInfo.resourceDataId}))
                                                                  AND lj0.name = ${namespaceInfo.nameSpaceName})
        GROUP BY DATE_TRUNC('hour', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
        ORDER BY date DESC
        LIMIT ${days};`
      }
      return Prisma.sql`
      SELECT AVG("k8s_external_endpoint"."K8sPodUtilization"."cpu")                     AS cpu,
            AVG("k8s_external_endpoint"."K8sPodUtilization"."mem")                     AS mem,
            DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt") AS date
      FROM "k8s_external_endpoint"."K8sPodUtilization"
      WHERE ("k8s_external_endpoint"."K8sPodUtilization"."id") IN (SELECT "t0"."id"
                                                                FROM "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
                                                                INNER JOIN "k8s_external_endpoint"."K8sPod" AS "j0"
                                                                ON ("j0"."id") = ("t0"."k8sPodId")
                                                                LEFT JOIN "k8s_external_endpoint"."K8sNamespace" AS "lj0"
                                                                ON ("lj0"."id") = ("j0"."namespaceId")
                                                                WHERE (("j0"."id") IN (SELECT "t1"."id"
                                                                                      FROM "k8s_external_endpoint"."K8sPod" AS "t1"
                                                                                      INNER JOIN "k8s_external_endpoint"."K8sCluster" AS "j1"
                                                                                      ON ("j1"."id") = ("t1"."clusterId")
                                                                                      WHERE "j1"."orgId" = ${orgId}
                                                                                      AND "j1"."cloudverseId" = ${namespaceInfo.resourceDataId}))
                                                                AND lj0.name = ${namespaceInfo.nameSpaceName})
      GROUP BY DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
      ORDER BY date DESC
      LIMIT ${days};`
    }

    if (unit == 'hour') {
      return Prisma.sql`
      SELECT SUM("k8s_external_endpoint"."K8sPodUtilization"."cpu")                      AS cpu,
            SUM("k8s_external_endpoint"."K8sPodUtilization"."mem")                      AS mem,
            DATE_TRUNC('hour', "k8s_external_endpoint"."K8sPodUtilization"."createdAt") AS date
      FROM "k8s_external_endpoint"."K8sPodUtilization"
      WHERE ("k8s_external_endpoint"."K8sPodUtilization"."id") IN (SELECT "t0"."id"
                                                                  FROM "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
                                                                  INNER JOIN "k8s_external_endpoint"."K8sPod" AS "j0"
                                                                  ON ("j0"."id") = ("t0"."k8sPodId")
                                                                  WHERE (("j0"."id") IN (SELECT "t1"."id"
                                                                                          FROM "k8s_external_endpoint"."K8sPod" AS "t1"
                                                                                          INNER JOIN "k8s_external_endpoint"."K8sCluster" AS "j1"
                                                                                          ON ("j1"."id") = ("t1"."clusterId")
                                                                                          WHERE "j1"."orgId" = ${orgId})))
      GROUP BY DATE_TRUNC('hour', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
      ORDER BY date DESC
      LIMIT ${days};`
    }

    return Prisma.sql`
      SELECT SUM("k8s_external_endpoint"."K8sPodUtilization"."cpu")                      AS cpu,
            SUM("k8s_external_endpoint"."K8sPodUtilization"."mem")                      AS mem,
            DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt") AS date
      FROM "k8s_external_endpoint"."K8sPodUtilization"
      WHERE ("k8s_external_endpoint"."K8sPodUtilization"."id") IN (SELECT "t0"."id"
                                                                  FROM "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
                                                                  INNER JOIN "k8s_external_endpoint"."K8sPod" AS "j0"
                                                                  ON ("j0"."id") = ("t0"."k8sPodId")
                                                                  WHERE (("j0"."id") IN (SELECT "t1"."id"
                                                                                          FROM "k8s_external_endpoint"."K8sPod" AS "t1"
                                                                                          INNER JOIN "k8s_external_endpoint"."K8sCluster" AS "j1"
                                                                                          ON ("j1"."id") = ("t1"."clusterId")
                                                                                          WHERE "j1"."orgId" = ${orgId})))
      GROUP BY DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
      ORDER BY date DESC
      LIMIT ${days};`
  }

  async describeNamespacesUtilizationChart(
    user: CurrentUserInterface,
    describeNameSpaceUtilizationChartArgs: DescribeNameSpaceUtilizationChartArgs,
  ) {
    const { orgId } = user
    const { startDate, endDate, period, namespaceId } =
      describeNameSpaceUtilizationChartArgs

    if (moment(startDate).isAfter(endDate)) {
      throw new BadRequestException('Start date must be before end date')
    }

    let namespaceInfo
    if (namespaceId) {
      const nameSpace = await this.prisma.containerNamespace.findFirst({
        where: {
          id: namespaceId,
          isDeleted: false,
          container: {
            resourceData: {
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
      if (!nameSpace) {
        throw new NotFoundException('NameSpace not found')
      }
      namespaceInfo = {
        nameSpaceName: nameSpace?.name,
        resourceDataId: nameSpace?.container?.resourceDataId,
      }
    }

    switch (period) {
      case 'DAILY': {
        const query = this.buildQueryGetNamespacesUtilization(
          orgId,
          'hour',
          24,
          namespaceInfo,
        )
        const utilization = await this.transformNamespacesUtilization(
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
        const query = this.buildQueryGetNamespacesUtilization(
          orgId,
          'day',
          7,
          namespaceInfo,
        )
        const utilization = await this.transformNamespacesUtilization(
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
        const query = this.buildQueryGetNamespacesUtilization(
          orgId,
          'day',
          30,
          namespaceInfo,
        )
        const utilization = await this.transformNamespacesUtilization(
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
        const query = this.buildQueryGetNamespacesCustomUtilization(
          orgId,
          start,
          end,
          namespaceInfo,
        )

        const utilization = await this.transformNamespacesUtilization(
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

  private buildQueryGetNamespacesCustomUtilization(
    orgId: number,
    startDate: string,
    endDate: string,
    namespaceInfo?: {
      nameSpaceName: string
      resourceDataId: number
    },
  ) {
    if (namespaceInfo?.nameSpaceName) {
      return Prisma.sql`
      SELECT AVG("k8s_external_endpoint"."K8sPodUtilization"."cpu")                     AS cpu,
            AVG("k8s_external_endpoint"."K8sPodUtilization"."mem")                     AS mem,
            DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt") AS date
      FROM "k8s_external_endpoint"."K8sPodUtilization"
      WHERE ("k8s_external_endpoint"."K8sPodUtilization"."id") IN (SELECT "t0"."id"
                                                                  FROM "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
                                                                  INNER JOIN "k8s_external_endpoint"."K8sPod" AS "j0"
                                                                  ON ("j0"."id") = ("t0"."k8sPodId")
                                                                  LEFT JOIN "k8s_external_endpoint"."K8sNamespace" AS "lj0"
                                                                  ON ("lj0"."id") = ("j0"."namespaceId")
                                                                  WHERE (("j0"."id") IN (SELECT "t1"."id"
                                                                                        FROM "k8s_external_endpoint"."K8sPod" AS "t1"
                                                                                        INNER JOIN "k8s_external_endpoint"."K8sCluster" AS "j1"
                                                                                        ON ("j1"."id") = ("t1"."clusterId")
                                                                                        WHERE "j1"."orgId" = ${orgId}
                                                                                        AND "j1"."cloudverseId" = ${namespaceInfo.resourceDataId}))
                                                                  AND lj0.name = ${namespaceInfo.nameSpaceName})
      AND "k8s_external_endpoint"."K8sPodUtilization"."createdAt" between CAST(${startDate} AS TIMESTAMP) and CAST(${endDate} AS TIMESTAMP)
      GROUP BY DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
      ORDER BY date DESC`
    }

    return Prisma.sql`
      SELECT SUM("k8s_external_endpoint"."K8sPodUtilization"."cpu")                      AS cpu,
            SUM("k8s_external_endpoint"."K8sPodUtilization"."mem")                      AS mem,
            DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")  AS date
      FROM "k8s_external_endpoint"."K8sPodUtilization"
      WHERE ("k8s_external_endpoint"."K8sPodUtilization"."id") IN (SELECT "t0"."id"
                                                                  FROM "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
                                                                  INNER JOIN "k8s_external_endpoint"."K8sPod" AS "j0"
                                                                  ON ("j0"."id") = ("t0"."k8sPodId")
                                                                  WHERE (("j0"."id") IN (SELECT "t1"."id"
                                                                                        FROM "k8s_external_endpoint"."K8sPod" AS "t1"
                                                                                        INNER JOIN "k8s_external_endpoint"."K8sCluster" AS "j1"
                                                                                        ON ("j1"."id") = ("t1"."clusterId")
                                                                                        WHERE "j1"."orgId" = ${orgId})))
      AND "k8s_external_endpoint"."K8sPodUtilization"."createdAt" between CAST(${startDate} AS TIMESTAMP) and CAST(${endDate} AS TIMESTAMP)
      GROUP BY DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
      ORDER BY date DESC;
`
  }
}
