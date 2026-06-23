import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { K8sPrismaService } from '@modules/prisma/k8s.prisma.service'
import { Integration, Prisma, ResourceData } from '@prisma/client'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AzureContainerPodService } from './azure/azure.pod.service'
import { CurrentUserInterface } from '../../../../common/interfaces/current-user.interface'
import { ClusterPodEntity } from '../k8s-cluster/entities/cluster-pod.entity'
import { IPaginatedType } from '../../../../common/abstractions/paginated.abstraction'
import { PaginationUtils } from '../../../../common/pagination/pagination.utils'
import { PaginationConstant } from '../../../../common/constants/pagination.constant'
import { DescribeClusterPodsArgs } from '../k8s-cluster/args/describe-cluster-pods.args'
import { GcpContainerPodService } from './gcp/gcp.pod.service'
import { AWSContainerPodService } from './aws/aws.pod.service'
import { DescribeClusterPodsStatusArgs } from '@modules/cloud-resources/container/k8s-cluster/args/describe-cluster-pods-status.args'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { DescribeOverviewPodsArgs } from '@modules/cloud-resources/container/pod/args/describe-overview-pods.args'
import moment from 'moment'
import Convert from '@utils/convert.utils'
import { CostTrendChartPodsQueryDto } from './args/cost-trend-chart-pods.args'
import { TrendChartTypeEnum } from '@common/enums/trend-chart.enum'
import { DescribePodsUtilizationChartArgs } from '@modules/cloud-resources/container/pod/args/describe-pods-utilization-chart.args'
import { AssetDetailInterface } from '@common/interfaces/asset-detail.interface'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import _ from 'lodash'
import { TagType } from '../../../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { TagCreateManyInput } from '../../../../@generated/prisma-nestjs-graphql/tag/tag-create-many.input'
import LabelMappingTransform from '../../../../common/transforms/label-mapping.transform'
import { ContainerType } from '@common/enums/container.enum'
import { IntegrationUtils, PrismaUtils } from '@utils'
import { DATE_FORMAT } from '@common/constants/time.constant'

@Injectable()
export class K8sPodService {
  private logger = new Logger(K8sPodService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly k8sPrisma: K8sPrismaService,
    private readonly azureContainerPodService: AzureContainerPodService,
    private readonly gcpContainerPodService: GcpContainerPodService,
    private readonly awsContainerPodService: AWSContainerPodService,
  ) {}

  // TODO: add documentation
  async describeClusterPods(
    user: CurrentUserInterface,
    describeClusterPodsArgs: DescribeClusterPodsArgs = {},
  ): Promise<IPaginatedType<ClusterPodEntity>> {
    const query = this.buildFindManyClusterPodsArgs(
      user,
      describeClusterPodsArgs,
    )
    let pods = await this.prisma.containerPod.findMany(query)
    const podsName = pods.map((item) => item.name)
    const podsCost = await this.getCostPodsFromAgent(user.orgId, podsName)
    pods = pods.map((pod) => {
      const cost = podsCost.find((item) => item.name === pod.name) || {}
      const { containerNode } = pod as any
      return {
        ...pod,
        cluster: { ...containerNode?.container?.resourceData },
        node: { ...containerNode },
        isAgent: false,
        ...cost,
      }
    })
    return PaginationUtils.buildPaginated(this.prisma.containerPod, pods, query)
  }

  async getPodsFromAgent(orgId: number, podNames: string[]): Promise<any> {
    const pods = await this.k8sPrisma.k8sPod.findMany({
      where: {
        name: {
          in: podNames,
        },
        k8sCluster: {
          orgId,
        },
      },
    })
    return pods
  }

  async getCostPodsFromAgent(orgId: number, podsName: string[]): Promise<any> {
    if (podsName?.length) {
      const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
        orgId,
        this.prisma,
      )

      const pods = await this.k8sPrisma.k8sPod.findMany({
        where: {
          name: {
            in: podsName,
          },
          k8sCluster: {
            OR: [{ orgId }, { integrationId: { in: integrationIds } }],
          },
        },
      })

      if (pods.length) {
        const podIds = pods.map((pod) => pod.id)
        const costPods = await this.totalCostPodsUpToMonth(podIds)
        const podsCost = pods.map((pod) => {
          const podCost = costPods.find((item) => item.podId === pod.id)
          return {
            name: pod.name,
            isAgent: true,
            totalCost: podCost?.totalCost || 0,
            cpuCost: podCost?.cpuCost || 0,
            ramCost: podCost?.ramCost || 0,
          }
        })
        return podsCost
      }
    }

    return []
  }

  async totalCostPodsUpToMonth(podIds: number[]): Promise<any[]> {
    const startTime = moment().startOf('month').toDate()
    const endTime = moment().endOf('month').toDate()

    const query = Prisma.sql`
      WITH cost AS (
        SELECT
          pc."podId" AS podId,
          DATE_TRUNC('hour', pc."startTime") AS startTime,
          SUM(pc."cpuCost") AS cpuCost,
          SUM(pc."ramCost") AS ramCost,
          SUM(pc."totalCost") AS totalCost
        FROM k8s_external_endpoint."K8sPodCost" pc
        WHERE
          pc."startTime" >= ${startTime} AND
          pc."startTime" <= ${endTime} AND
          pc."podId" IN (${Prisma.join(podIds)})
        GROUP BY DATE_TRUNC('hour', pc."startTime"), pc."podId"
      )
      SELECT podId as "podId", SUM(totalCost) AS "totalCost", AVG(cpuCost) AS "cpuCost", AVG(ramCost) AS "ramCost"
      FROM cost
      GROUP BY podId;`

    return this.k8sPrisma.$queryRaw(query)
  }

  async getClusterPodsStatus(
    user: CurrentUserInterface,
    describeClusterPodsStatusArgs: DescribeClusterPodsStatusArgs = {},
  ) {
    const query = this.buildFindManyClusterPodsArgs(
      user,
      describeClusterPodsStatusArgs,
    )
    const pods = await this.prisma.containerPod.findMany(query)
    return {
      total: pods.length,
      scheduled: pods.filter(
        (p) => p.resourceState !== ResourceDataState.PENDING,
      ).length,
      unScheduled: pods.filter(
        (p) => p.resourceState === ResourceDataState.PENDING,
      ).length,
    }
  }

  private getPricingModelByNodeType(type: string) {
    switch (type) {
      case ResourceTypeEnum.CE_INSTANCE:
        return 'OnDemand'
      case ResourceTypeEnum.CE_SPOT_INSTANCE:
        return 'Spot'
      case ResourceTypeEnum.CE_RESERVED_INSTANCE:
        return 'Reserved'
    }
  }

  private async deserializePod(pod) {
    const provider =
      pod.containerNode?.container?.resourceData?.jobInfo?.integration?.provider
    const nodeResourceType = await this.prisma.resourceType.findUnique({
      where: {
        id: pod.containerNode?.resourceTypeId,
      },
    })

    const resourceTypeDisplayName = this.getPricingModelByNodeType(
      nodeResourceType.name,
    )
    const details: Array<AssetDetailInterface> = [
      {
        order: 1,
        title: 'Node ID',
        value: pod.containerNode?.cloudId,
        key: 'nodeId',
      },
      {
        order: 2,
        title: 'Manage By',
        value: pod.containerNode?.container?.type,
        key: 'manageBy',
      },
      {
        order: 3,
        title: 'Instance Type',
        value: pod.containerNode?.variant?.InstanceType,
        key: 'instanceType',
      },
      {
        order: 4,
        title: 'Cluster',
        value: pod.containerNode?.container?.name,
        key: 'cluster',
      },
      // {
      //   order: 5,
      //   title: 'Container Count',
      //   value: pod.containerNode?.containerCount,
      //   key: 'containerCount'
      // },
      // {
      //   order: 6,
      //   title: 'PV Count',
      //   value: pod.containerNode?.pvCount,
      //   key: 'pvCount'
      // },
      {
        order: 7,
        title: 'Instance Pricing',
        value: resourceTypeDisplayName,
        key: 'instancePricing',
      },
      {
        order: 8,
        title: 'Region',
        value: pod.containerNode?.variant?.Placement?.AvailabilityZone,
        key: 'region',
      },
      {
        order: 9,
        title: 'Created On',
        value: pod.resourceCreatedTime || pod.createdAt,
        key: 'createdAt',
      },
      // {
      //   order: 10,
      //   title: 'Instance Cost',
      //   value: pod.containerNode?.container?.resourceData?.instanceCost,
      //   key: 'instanceCost',
      // },
      // {
      //   order: 11,
      //   title: 'Cost Per CPU',
      //   value: pod.containerNode?.container?.resourceData?.costPerCpu,
      //   key: 'costPerCpu',
      // },
    ]

    return {
      ...pod,
      id: pod.id,
      name: pod.name,
      assetType: ContainerType.POD,
      provider,
      details,
      cloudId: pod.cloudId,
      resourceState: pod.resourceState,
    }
  }

  async describePod(user: CurrentUserInterface, podId: number) {
    const pod = await this.prisma.containerPod.findFirst({
      where: {
        id: podId,
        isDeleted: false,
        containerNode: {
          container: {
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
                  isDeleted: false,
                },
              },
            },
          },
        },
      },
      include: {
        containerNode: {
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
          },
        },
        containerNamespace: true,
      },
    })

    if (!pod) {
      throw new NotFoundException('Pod not found')
    }
    return await this.deserializePod(pod)
  }

  // TODO: add documentation
  // TODO: refactor, change the pagination
  private buildFindManyClusterPodsArgs(
    user: CurrentUserInterface,
    describeClusterPodsArgs: DescribeClusterPodsArgs,
  ): Prisma.ContainerPodFindManyArgs {
    const { cursor, take, skip, containerIds, filter } = describeClusterPodsArgs
    const where: Prisma.ContainerPodWhereInput = {
      AND: [
        {
          isDeleted: false,
          containerNode: {
            isDeleted: false,
            container: {
              isDeleted: false,
              id: containerIds?.length > 0 ? { in: containerIds } : undefined,
              resourceData: {
                isDeleted: false,
                jobInfo: {
                  integration: {
                    ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
                    isDeleted: false,
                  },
                },
              },
            },
          },
        },
        ...PrismaUtils.buildFilterQueryForContainerPod(filter),
      ],
    }

    const include: Prisma.ContainerPodInclude = {
      containerNode: {
        select: {
          id: true,
          name: true,
          cloudId: true,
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
                          orgId: true,
                          provider: true,
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      containerNamespace: {
        select: {
          id: true,
          name: true,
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
          await this.azureContainerPodService.fetchPod(resourceData)
        break
      }
      case CloudProvider.GCP: {
        dataToSaveToDB =
          await this.gcpContainerPodService.fetchPod(resourceData)
        break
      }
      case CloudProvider.AWS: {
        dataToSaveToDB =
          await this.awsContainerPodService.fetchPod(resourceData)
        break
      }
      default: {
        this.logger.warn(`not sync K8s pod in ${provider}`)
        return
      }
    }

    // Get all namespaces from db base on containerId
    const listContainerIds = dataToSaveToDB.map((item) => item.containerId)
    const podsFromDB = await this.prisma.containerPod.findMany({
      where: {
        containerId: {
          in: listContainerIds,
        },
        isDeleted: false,
      },
    })
    // Deleted pod: nodes which are not in list of nodes from cloud but in db
    const deletedPods = podsFromDB.filter(
      (pod) => !dataToSaveToDB.some((p) => p.cloudId === pod.cloudId),
    )

    // New pods: pods which are in list of pods from cloud but not in db
    const newPods = dataToSaveToDB.filter(
      (pod) => !podsFromDB.some((p) => p.cloudId === pod.cloudId),
    )

    // Update pods: pods which are in list of pods from cloud and in db
    const updatedPods = podsFromDB.filter((pod) =>
      dataToSaveToDB.some((p) => p.cloudId === pod.cloudId),
    )

    // Delete pods
    await this.prisma.containerPod.updateMany({
      where: {
        id: {
          in: deletedPods.map((node) => node.id),
        },
      },
      data: {
        isDeleted: true,
      },
    })

    // Create new pods
    await this.prisma.containerPod.createMany({
      data: newPods,
    })

    // Update pods
    const updatePodMapping = {}
    for (const pod of dataToSaveToDB) {
      updatePodMapping[pod.cloudId] = pod
    }

    for (const node of updatedPods) {
      this.prisma.containerPod
        .update({
          where: {
            id: node.id,
          },
          data: updatePodMapping[node.cloudId],
        })
        .catch((e) => {
          this.logger.warn(e)
        })
    }
  }

  async syncLabels(orgId) {
    // Get all pods from db base on orgId
    const pods = await this.prisma.containerPod.findMany({
      where: {
        containerNode: {
          container: {
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              },
            },
          },
        },
      },
      select: {
        name: true,
        id: true,
        containerNamespaceId: true,
      },
    })

    const listPodsFromAgent = await this.getPodsFromAgent(
      orgId,
      pods.map((item) => item.name),
    )

    const listTagsToSaveToDB = [] as TagCreateManyInput[]
    for (const pod of listPodsFromAgent) {
      if (pod.labels) {
        for (const key of Object.keys(pod.labels)) {
          listTagsToSaveToDB.push({
            orgId: orgId,
            key: key,
            value: pod.labels[key],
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

    const mappedPods = pods.map((pod) => {
      const podFromAgent =
        listPodsFromAgent.find((item) => item.name === pod.name) || {}
      return {
        ...pod,
        isPod: true,
        labels: podFromAgent.labels,
      }
    })

    const labelMapping = LabelMappingTransform(
      mappedPods.filter((item) => item.labels),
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

  async getPodsDB(user: CurrentUserInterface) {
    return this.prisma.containerPod.findMany({
      where: {
        isDeleted: false,
        containerNode: {
          isDeleted: false,
          container: {
            isDeleted: false,
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(user.orgId),
                  isDeleted: false,
                },
              },
            },
          },
        },
      },
    })
  }

  async getCostTopPods(user: CurrentUserInterface) {
    const podsDB = await this.getPodsDB(user)
    const podsName = podsDB.map((pod) => pod.name)

    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      user.orgId,
      this.prisma,
    )

    if (podsName?.length) {
      const totalcost = await this.k8sPrisma.k8sPodCost.groupBy({
        by: ['podId'],
        _sum: {
          totalCost: true,
        },
        where: {
          K8sPod: {
            name: {
              in: podsName,
            },
            k8sCluster: {
              OR: [
                { orgId: user.orgId },
                { integrationId: { in: integrationIds } },
              ],
            },
          },
        },
      })

      if (totalcost?.length) {
        const podIds = totalcost.map((pod) => pod.podId)
        const pods = (
          await this.k8sPrisma.k8sPod.findMany({
            where: {
              id: {
                in: podIds,
              },
            },
          })
        ).map((pod) => {
          const costPod = totalcost.find((item) => item.podId === pod.id)
          return {
            name: pod.name,
            totalCost: costPod?._sum?.totalCost || 0,
          }
        })
        pods.sort((a, b) => b.totalCost - a.totalCost)
        const topPods = pods.slice(0, 5)
        if (pods.length > 5) {
          const restSum = pods.slice(5, pods.length).reduce((sum, current) => {
            return (sum += current.totalCost)
          }, 0)
          topPods.push({
            name: 'other',
            totalCost: restSum,
          })
        }

        return topPods
      }
    }

    return []
  }

  async getTotalPodsCard(user: CurrentUserInterface) {
    const podsDB = await this.getPodsDB(user)
    const podsName = podsDB.map((pod) => pod.name)
    if (podsName?.length) {
      const scheduledPodIds = []
      const unScheduledPodIds = []
      podsDB.forEach((pod) => {
        if (pod.isScheduled) {
          scheduledPodIds.push(pod.id)
        } else {
          unScheduledPodIds.push(pod.id)
        }
      })

      const startTime = moment().startOf('month').toDate()
      const endTime = moment().utc().endOf('date').toDate()
      const costScheduled = (
        await this.k8sPrisma.k8sPodCost.aggregate({
          _sum: {
            totalCost: true,
          },
          where: {
            K8sPod: {
              id: {
                in: scheduledPodIds,
              },
            },
            startTime: {
              gte: startTime,
              lte: endTime,
            },
          },
        })
      )._sum.totalCost

      const costUnScheduled = (
        await this.k8sPrisma.k8sPodCost.aggregate({
          _sum: {
            totalCost: true,
          },
          where: {
            K8sPod: {
              id: {
                in: unScheduledPodIds,
              },
            },
            startTime: {
              gte: startTime,
              lte: endTime,
            },
          },
        })
      )._sum.totalCost

      return {
        total: podsDB.length,
        scheduled: scheduledPodIds.length,
        unScheduled: unScheduledPodIds.length,
        scheduledCost: costScheduled,
        unScheduledCost: costUnScheduled,
      }
    }

    return {}
  }

  async describeOverviewPods(
    user: CurrentUserInterface,
    describeClusterPodsArgs: DescribeOverviewPodsArgs,
  ) {
    const { podId } = describeClusterPodsArgs
    const { orgId } = user

    // get the clusterId of this pod
    const pod = await this.prisma.containerPod.findFirst({
      where: {
        id: podId,
        isDeleted: false,
        containerNode: {
          container: {
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: IntegrationUtils.getPrismaOrgIdQueryInput(
                  user.orgId,
                ),
              },
            },
          },
        },
      },
      include: {
        containerNode: {
          include: {
            container: {
              select: {
                resourceDataId: true,
              },
            },
          },
        },
      },
    })
    if (!pod) {
      throw new NotFoundException(`Pod with id ${podId} not found`)
    }

    const podName = pod?.name
    const resourceDataId = pod?.containerNode?.container?.resourceDataId
    const clusterNode = pod?.containerNode?.name

    // Get the pod utilization
    // cloudverseId (k8s external endpoint) is the resourceDataId in Cloud Provider Driver

    // start time is the first day of this month
    // end time is the current time
    const startTime = moment().startOf('month').toDate()
    const endTime = moment().utc().endOf('date').toDate()

    const k8sPodUtilization = await this.k8sPrisma.k8sPodUtilization.aggregate({
      where: {
        pod: {
          name: podName,
          k8sCluster: {
            cloudverseId: resourceDataId,
            orgId,
          },
          k8sNode: {
            name: clusterNode,
          },
        },
        createdAt: {
          gte: startTime,
          lte: endTime,
        },
      },
      _avg: {
        cpu: true,
        mem: true,
      },
    })

    const k8sPod = await this.k8sPrisma.k8sPod.findFirst({
      where: {
        name: podName,
        k8sCluster: {
          cloudverseId: resourceDataId,
          orgId,
        },
      },
      include: {
        k8sPodUtilization: true,
      },
    })

    if (!k8sPod) {
      // No data
      return {}
    }

    const cpuOverview = {
      cpuUtilized: Convert.convertMiniValueToCpu(k8sPodUtilization._avg.cpu),
      cpuRequested: Convert.convertMiniValueToCpu(k8sPod.cpuRequests),
      unit: 'CPU',
    }
    const memOverview = {
      memUtilized: Convert.convertMiniValueToGigaByte(
        k8sPodUtilization._avg.mem,
      ),
      memRequested: Convert.convertMiniValueToGigaByte(k8sPod.memRequests),
      unit: 'GB',
    }

    const podCost =
      (
        await this.k8sPrisma.k8sPodCost.aggregate({
          _sum: {
            totalCost: true,
          },
          where: {
            K8sPod: {
              name: pod.name,
              k8sCluster: {
                cloudverseId: resourceDataId,
                orgId,
              },
            },
            startTime: {
              gte: startTime,
              lte: endTime,
            },
          },
        })
      )?._sum?.totalCost || 0

    return {
      cpuOverview,
      memOverview,
      podScheduled: k8sPod.podScheduled,
      monthToDateCost: podCost,
    }
  }

  async getCostTrendChartPods(
    user: CurrentUserInterface,
    dto: CostTrendChartPodsQueryDto,
  ) {
    const { orgId } = user
    const { startDate, endDate, type } = dto

    if (moment(startDate).isAfter(endDate)) {
      throw new BadRequestException('Start date must be before end date')
    }

    const podsDB = await this.getPodsDB(user)
    const podsName = podsDB.map((pod) => pod.name)

    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    if (podsName?.length) {
      const podsCost = await this.k8sPrisma.k8sPodCost.findMany({
        where: {
          startTime: {
            gte: startDate,
            lte: endDate,
          },
          K8sPod: {
            name: {
              in: podsName,
            },
            k8sCluster: {
              OR: [{ orgId }, { integrationId: { in: integrationIds } }],
            },
          },
        },
      })

      if (podsCost.length) {
        let data = []
        switch (type) {
          case TrendChartTypeEnum.HOURLY:
            data = this.costTrendChartGroupByHourly(podsCost)
            break
          case TrendChartTypeEnum.WEEKLY:
            data = this.costTrendChartGroupByWeekly(podsCost)
            break
          case TrendChartTypeEnum.MONTHLY:
            data = this.costTrendChartGroupByMonthly(podsCost)
            break
          default:
            data = this.costTrendChartGroupByDaily(podsCost)
            break
        }
        data = data.map((item) => {
          item.date = moment(item.date).toISOString()
          return item
        })

        data = _.sortBy(data, (item) => {
          return new Date(item.date).getTime()
        })

        return [
          {
            name: 'Total Cost',
            data: data,
          },
        ]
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

  async describePodsUtilizationCards(user: CurrentUserInterface) {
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

    const k8sPods = await this.k8sPrisma.k8sPod.aggregate({
      where: {
        k8sCluster: {
          OR: [{ orgId }, { integrationId: { in: integrationIds } }],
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

    const podsUtilization = await this.k8sPrisma.k8sPodUtilization.aggregate({
      where: {
        pod: {
          k8sCluster: {
            OR: [{ orgId }, { integrationId: { in: integrationIds } }],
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
    const cpuOverview = {
      cpuRequested: Convert.convertMiniValueToCpu(k8sPods._sum.cpuRequests),
      cpuUtilization: Convert.convertMiniValueToCpu(podsUtilization._sum.cpu),
      cpuProvisioned: 0, // TODO: calculate this value
    }

    const memOverview = {
      memRequested: Convert.convertMiniValueToGigaByte(
        k8sPods._sum.memRequests,
      ),
      memUtilization: Convert.convertMiniValueToGigaByte(
        podsUtilization._sum.mem,
      ),
      cpuProvisioned: 0, // TODO: calculate this value
    }

    return {
      cpuOverview,
      memOverview,
    }
  }

  private async transformPodsUtilization(orgId: number, query: Prisma.Sql) {
    const result: Array<{
      cpu: number
      mem: number
      date: Date
    }> = await this.k8sPrisma.$queryRaw(query)

    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const requested = await this.k8sPrisma.k8sPod.aggregate({
      where: {
        k8sCluster: {
          OR: [{ orgId }, { integrationId: { in: integrationIds } }],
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

  private async buildQueryGetPodsUtilization(
    orgId: number,
    unit = 'hour',
    days: number,
    podInfo?: {
      podName: string
      resourceDataId: number
      clusterNodeName: string
    },
  ) {
    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const orgWhere = Prisma.sql`(j1."orgId" = ${orgId} OR j1."integrationId" IN (${Prisma.join(integrationIds)}))`
    const frequency = unit === 'hour' ? Prisma.sql`'hour'` : Prisma.sql`'day'`

    const resourceWhere = podInfo?.resourceDataId
      ? Prisma.sql`"j1"."cloudverseId" = ${podInfo.resourceDataId}`
      : Prisma.sql`TRUE`

    const podNameWhere = podInfo?.podName
      ? Prisma.sql`j0.name = ${podInfo.podName}`
      : Prisma.sql`TRUE`

    return Prisma.sql`
      SELECT
        AVG("k8s_external_endpoint"."K8sPodUtilization"."cpu") AS cpu,
        AVG("k8s_external_endpoint"."K8sPodUtilization"."mem") AS mem,
        DATE_TRUNC(${frequency}, "k8s_external_endpoint"."K8sPodUtilization"."createdAt") AS date
      FROM
        "k8s_external_endpoint"."K8sPodUtilization"
      WHERE
        "k8s_external_endpoint"."K8sPodUtilization"."id" IN (
          SELECT
            "t0"."id"
          FROM
            "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
          INNER JOIN
            "k8s_external_endpoint"."K8sPod" AS "j0"
          ON
            "j0"."id" = "t0"."k8sPodId"
          WHERE
            "j0"."id" IN (
              SELECT
                "t1"."id"
              FROM
                "k8s_external_endpoint"."K8sPod" AS "t1"
              INNER JOIN
                "k8s_external_endpoint"."K8sCluster" AS "j1"
              ON
                "j1"."id" = "t1"."clusterId"
              WHERE
                ${orgWhere}
                AND ${resourceWhere}
            )
            AND ${podNameWhere}
        )
      GROUP BY
        DATE_TRUNC(${frequency}, "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
      ORDER BY
        date DESC
      LIMIT
        ${days};
    `
  }

  async describePodsUtilizationChart(
    user: CurrentUserInterface,
    describePodsUtilizationChartArgs: DescribePodsUtilizationChartArgs,
  ) {
    const { orgId } = user
    const { startDate, endDate, period, podId } =
      describePodsUtilizationChartArgs

    if (moment(startDate).isAfter(endDate)) {
      throw new BadRequestException('Start date must be before end date')
    }

    let podInfo

    if (podId) {
      const pod = await this.prisma.containerPod.findFirst({
        where: {
          id: podId,
          isDeleted: false,
          containerNode: {
            container: {
              resourceData: {
                jobInfo: {
                  integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                },
              },
            },
          },
        },
        include: {
          containerNode: {
            include: {
              container: {
                select: {
                  resourceDataId: true,
                },
              },
            },
          },
        },
      })
      if (!pod) {
        throw new NotFoundException('Pod not found')
      }
      podInfo = {
        podName: pod?.name,
        resourceDataId: pod?.containerNode?.container?.resourceDataId,
        clusterNodeName: pod?.containerNode?.name,
      }
    }

    switch (period) {
      case 'DAILY': {
        const query = await this.buildQueryGetPodsUtilization(
          orgId,
          'hour',
          24,
          podInfo,
        )

        const utilization = await this.transformPodsUtilization(orgId, query)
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
        const query = await this.buildQueryGetPodsUtilization(
          orgId,
          'day',
          7,
          podInfo,
        )
        const utilization = await this.transformPodsUtilization(orgId, query)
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
        const query = await this.buildQueryGetPodsUtilization(
          orgId,
          'day',
          30,
          podInfo,
        )
        const utilization = await this.transformPodsUtilization(orgId, query)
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
        const query = await this.buildQueryGetPodsCustomUtilization(
          orgId,
          start,
          end,
          podInfo,
        )

        const utilization = await this.transformPodsUtilization(orgId, query)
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

  private async buildQueryGetPodsCustomUtilization(
    orgId: number,
    startDate: string,
    endDate: string,
    podInfo?: {
      podName: string
      resourceDataId: number
      clusterNodeName: string
    },
  ) {
    const integrationIds = await IntegrationUtils.getIntegrationIdsByOrg(
      orgId,
      this.prisma,
    )

    const resourceWhere = podInfo?.resourceDataId
      ? Prisma.sql`"j1"."cloudverseId" = ${podInfo.resourceDataId}`
      : Prisma.sql`TRUE`

    const podNameWhere = podInfo?.podName
      ? Prisma.sql`j0.name = ${podInfo.podName}`
      : Prisma.sql`TRUE`

    return Prisma.sql`
      SELECT
        AVG("k8s_external_endpoint"."K8sPodUtilization"."cpu") AS cpu,
        AVG("k8s_external_endpoint"."K8sPodUtilization"."mem") AS mem,
        DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt") AS date
      FROM
        "k8s_external_endpoint"."K8sPodUtilization"
      WHERE
        "k8s_external_endpoint"."K8sPodUtilization"."id" IN (
          SELECT
            "t0"."id"
          FROM
            "k8s_external_endpoint"."K8sPodUtilization" AS "t0"
          INNER JOIN
            "k8s_external_endpoint"."K8sPod" AS "j0"
          ON
            "j0"."id" = "t0"."k8sPodId"
          WHERE
            "j0"."id" IN (
              SELECT
                "t1"."id"
              FROM
                "k8s_external_endpoint"."K8sPod" AS "t1"
              INNER JOIN
                "k8s_external_endpoint"."K8sCluster" AS "j1"
              ON
                "j1"."id" = "t1"."clusterId"
              WHERE
                (j1."orgId" = ${orgId} OR j1."integrationId" IN (${Prisma.join(integrationIds)}))
                AND ${resourceWhere}
            )
            AND ${podNameWhere}
        )
        AND "k8s_external_endpoint"."K8sPodUtilization"."createdAt" BETWEEN
          CAST(${startDate} AS TIMESTAMP)
          AND CAST(${endDate} AS TIMESTAMP)
      GROUP BY
        DATE_TRUNC('day', "k8s_external_endpoint"."K8sPodUtilization"."createdAt")
      ORDER BY
        date DESC;
    `
  }
}
