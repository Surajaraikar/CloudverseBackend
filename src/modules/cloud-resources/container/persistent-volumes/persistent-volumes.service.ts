import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { DateRange } from '@common/entities/date-range.entity'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { Integration, Prisma, ResourceData } from '@prisma/client'
import moment from 'moment/moment'
import { PersistentVolumesOverviewEntity } from './entities/pv-card-overview.entity'
import { GcpPersistentVolumesService } from './gcp/persistent-volumes-gcp.service'
import { BaseCountPV } from './entities/pv-base-count.entity'
import {
  ContainerType,
  DisplayNamePVCsOverview,
  DisplayNamePVOverview,
  TitlePVCardOverview,
  TitlePVCsCardOverview,
} from '@common/enums/container.enum'
import { DescribePVInput } from './args/describe-pv.dto'
import { CustomCloudProvider } from '@common/enums/custom-cloud-provider.enum'
import { DescribePVFilterInput } from './args/describe-pv-filter.dto'
import { PersistentVolumesEntity } from './entities/pv.entity'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { DescribePVDetailInput } from './args/describe-pv-detail.dto'
import { PersistentVolumeDetailEntity } from './entities/pv-detail.entity'
import { PersistentVolumesClaimEntity } from './entities/pvc.entity'
import { PersistentVolumeClaimDetailEntity } from './entities/pvc-detail.entity'
import { DescribePVClaimDetailInput } from './args/describe-pvc-detail.dto'
import { AssetDetailInterface } from '@common/interfaces/asset-detail.interface'
import { DescribePVCostByTimeSeriesInput } from './args/describe-pv-cost-by-time-series.dto'
import { PVCostByTimeSeriesEntity } from './entities/pv-cost-by-time-series.entity'
import { DescribePVTopNodeBySpendInput } from './args/describe-pv-top-node-by-spend.dto'
import { DescribePVPotentialSavingsInput } from './args/describe-pv-potential-savings.dto'
import { PVPotentialSavingsEntity } from './entities/pv-potential-savings.entity'
import { CostByTimeSeriesEntity } from './entities/cost-by-time-series.entity'
// import { AverageMonthlyCostArgs } from '../node/args/average-monthly-cost.args'
import { ResourceState } from './enum/resourceDataState.enum'
import { CostByPersistentVolumeNameEntity } from './entities/cost-by-pv.entity'
import { AwsPersistentVolumesService } from './aws/persistent-volumes-aws.service'
import { IntegrationUtils } from '@utils'

const monthToText = {
  '1': 'Jan',
  '2': 'Feb',
  '3': 'Mar',
  '4': 'Apr',
  '5': 'May',
  '6': 'Jun',
  '7': 'Jul',
  '8': 'Aug',
  '9': 'Sep',
  '10': 'Oct',
  '11': 'Nov',
  '12': 'Dec',
}

const topCostNodeNumber = 5
@Injectable()
export class PersistentVolumesService {
  private logger = new Logger(PersistentVolumesService.name)

  constructor(
    private readonly prismaService: PrismaService,
    // private readonly k8sPrisma: K8sPrismaService,
    private readonly gcpPersistentVolumesService: GcpPersistentVolumesService,
    private readonly awsPersistentVolumesService: AwsPersistentVolumesService,
  ) {}

  // Discovery Persistent Volumes
  async syncDataPersistentVolume(
    integration: Integration,
    resourceData: Array<ResourceData>,
  ): Promise<void> {
    const { provider } = integration

    const dataToSaveToDB = await this.fetchPersistentVolumesByProvider(
      provider as CloudProvider,
      integration,
      resourceData,
    )

    if (!dataToSaveToDB?.length) {
      return
    }

    // Get all PV from db base on containerId
    const listContainerIds = dataToSaveToDB.map((item) => item.containerId)
    const pvFromDB =
      await this.prismaService.containerPersistentVolume.findMany({
        where: {
          containerId: {
            in: listContainerIds,
          },
          isDeleted: false,
        },
      })

    this.compareAndStorePersistentVolumes(dataToSaveToDB, pvFromDB)
  }

  private async fetchPersistentVolumesByProvider(
    provider: CloudProvider,
    integration: Integration,
    resourceData: Array<ResourceData>,
  ): Promise<any[]> {
    switch (provider) {
      case CloudProvider.GCP: {
        return await this.gcpPersistentVolumesService.fetchPersistentVolumes(
          integration,
          resourceData,
        )
      }
      case CloudProvider.AWS: {
        return await this.awsPersistentVolumesService.fetchPersistentVolumes(
          integration,
          resourceData,
        )
      }
      default: {
        this.logger.warn(`Not sync K8s Persistent Volumes in ${provider}`)
        return []
      }
    }
  }

  private compareAndStorePersistentVolumes(dataToSaveToDB, pvFromDB): void {
    // Deleted persistent volumes: pv which are not in list of pv but in db
    const deletedPV = pvFromDB.filter(
      (pv) => !dataToSaveToDB.some((n) => n.cloudId === pv.cloudId),
    )

    // New persistent volumes: pv which are in list of pv from cloud but not in db
    const newPV = dataToSaveToDB.filter(
      (pv) => !pvFromDB.some((n) => n.cloudId === pv.cloudId),
    )

    // Update persistent volumes: pv which are in list of pv from cloud and in db
    const updatedPV = pvFromDB.filter((pv) =>
      dataToSaveToDB.some((n) => n.cloudId === pv.cloudId),
    )

    // Delete persistent volume
    this.prismaService.containerPersistentVolume
      .updateMany({
        where: {
          id: {
            in: deletedPV.map((pv) => pv.id),
          },
        },
        data: {
          isDeleted: true,
        },
      })
      .catch((e) => {
        this.logger.warn(e)
      })

    // Create new pv
    this.prismaService.containerPersistentVolume
      .createMany({
        data: newPV,
      })
      .catch((e) => {
        this.logger.warn(e)
      })

    // Update pv
    const updatePVMapping = {}
    dataToSaveToDB.forEach((pv) => {
      updatePVMapping[pv.cloudId] = pv
    })

    for (const pv of updatedPV) {
      this.prismaService.containerPersistentVolume
        .update({
          where: {
            id: pv.id,
          },
          data: updatePVMapping[pv.cloudId],
        })
        .catch((e) => {
          this.logger.warn(e)
        })
    }
  }
  // Discovery Persistent Volume Claim
  async syncDataPersistentVolumeClaim(
    integration: Integration,
    resourceData: Array<ResourceData>,
  ): Promise<void> {
    const { provider } = integration

    const dataToSaveToDB = await this.fetchPersistentVolumesClaimByProvider(
      provider as CloudProvider,
      integration,
      resourceData,
    )

    if (!dataToSaveToDB?.length) {
      return
    }

    // Get all PV from db base on containerId
    const listContainerIds = dataToSaveToDB.map((item) => item.containerId)
    const pvcFromDB =
      await this.prismaService.containerPersistentVolumeClaim.findMany({
        where: {
          containerId: {
            in: listContainerIds,
          },
          isDeleted: false,
        },
      })

    this.compareAndStorePersistentVolumesClaims(dataToSaveToDB, pvcFromDB)
  }

  private async fetchPersistentVolumesClaimByProvider(
    provider: CloudProvider,
    integration: Integration,
    resourceData: Array<ResourceData>,
  ) {
    switch (provider) {
      case CloudProvider.GCP: {
        return await this.gcpPersistentVolumesService.fetchPersistentVolumesClaim(
          integration,
          resourceData,
        )
      }
      case CloudProvider.AWS: {
        return await this.awsPersistentVolumesService.fetchPersistentVolumesClaim(
          integration,
          resourceData,
        )
      }
      default: {
        this.logger.warn(
          `Not sync K8s Persistent Volumes Claims in ${provider}`,
        )
        return []
      }
    }
  }

  private compareAndStorePersistentVolumesClaims(
    dataToSaveToDB,
    pvcFromDB,
  ): void {
    // Deleted PV: pvc which are not in list of pvc from cloud but in db
    const deletedPV = pvcFromDB.filter(
      (pvc) => !dataToSaveToDB.some((n) => n.cloudId === pvc.cloudId),
    )

    // New PV: pvc which are in list of pvc from cloud but not in db
    const newPVC = dataToSaveToDB.filter(
      (pvc) => !pvcFromDB.some((n) => n.cloudId === pvc.cloudId),
    )

    // Update pvc: pvc which are in list of pvcs from cloud and in db
    const updatedPV = pvcFromDB.filter((pv) =>
      dataToSaveToDB.some((n) => n.cloudId === pv.cloudId),
    )

    // Delete pvc
    this.prismaService.containerPersistentVolumeClaim
      .updateMany({
        where: {
          id: {
            in: deletedPV.map((pv) => pv.id),
          },
        },
        data: {
          isDeleted: true,
        },
      })
      .catch((e) => {
        this.logger.error({
          describe: '_storeContainerPersistentVolumesClaimRecord failed',
          error: e,
        })
      })

    // Create new pv
    const batchOperations = []

    for (const pvc of newPVC) {
      const insertConnectQuery =
        this.prismaService.containerPersistentVolumeClaim.create({
          data: pvc,
        })

      batchOperations.push(insertConnectQuery)
    }

    this.prismaService
      .connectMasterDB()
      .$transaction(batchOperations)
      .catch((e) => {
        this.logger.error({
          describe: '_storeContainerPersistentVolumesClaimRecord failed',
          error: e,
        })
      })

    // Update pvc
    const updatePVCMapping = {}
    dataToSaveToDB.forEach((pvc) => {
      updatePVCMapping[pvc.cloudId] = pvc
    })

    for (const pvc of updatedPV) {
      this.prismaService.containerPersistentVolumeClaim
        .update({
          where: {
            id: pvc.id,
          },
          data: updatePVCMapping[pvc.cloudId],
        })
        .catch((e) => {
          this.logger.warn(e)
        })
    }
  }

  // API PV and PVC
  async getClustersNoInclude(orgId: number, providers: CustomCloudProvider) {
    return !providers || providers === CustomCloudProvider.ALL_PROVIDERS
      ? await this.prismaService.container.findMany({
          where: {
            isDeleted: false,
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  isDeleted: false,
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                },
              },
            },
          },
        })
      : await this.prismaService.container.findMany({
          where: {
            isDeleted: false,
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  isDeleted: false,
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  provider: providers,
                },
              },
            },
          },
        })
  }

  async getClustersWithInclude(orgId: number, providers: CustomCloudProvider) {
    return !providers || providers === CustomCloudProvider.ALL_PROVIDERS
      ? await this.prismaService.container.findMany({
          where: {
            isDeleted: false,
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  isDeleted: false,
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                },
              },
            },
          },
          include: {
            resourceData: {
              include: {
                jobInfo: {
                  include: {
                    integration: {
                      select: {
                        provider: true,
                        orgId: true,
                      },
                    },
                  },
                },
              },
            },
          },
        })
      : await this.prismaService.container.findMany({
          where: {
            isDeleted: false,
            resourceData: {
              isDeleted: false,
              jobInfo: {
                integration: {
                  isDeleted: false,
                  ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
                  provider: providers,
                },
              },
            },
          },
          include: {
            resourceData: {
              include: {
                jobInfo: {
                  include: {
                    integration: {
                      select: {
                        provider: true,
                        orgId: true,
                      },
                    },
                  },
                },
              },
            },
          },
        })
  }

  // TODO: add documentation, and caching the result
  async describePersistentVolumesOverview(
    describePVInput: DescribePVInput,
    user: CurrentUserInterface,
  ): Promise<Array<PersistentVolumesOverviewEntity>> {
    const { providers } = describePVInput

    const clusters = await this.getClustersNoInclude(user.orgId, providers)

    const clusterIds = clusters.map((cluster) => cluster.id)

    if (!clusterIds.length) {
      const totalPVs: PersistentVolumesOverviewEntity = {
        label: TitlePVCardOverview.TOTAL_PV,
        displayName: DisplayNamePVOverview.TOTAL_PV,
        value: 0,
      }

      const totalPVBound: PersistentVolumesOverviewEntity = {
        label: TitlePVCardOverview.TOTAL_PV_BOUND,
        displayName: DisplayNamePVOverview.TOTAL_PV_BOUND,
        value: 0,
      }

      const totalPVUnbound: PersistentVolumesOverviewEntity = {
        label: TitlePVCardOverview.TOTAL_PV_UNBOUND,
        displayName: DisplayNamePVOverview.TOTAL_PV_UNBOUND,
        value: 0,
      }
      // TODO: Implement the total cost of persistent volumes
      const totalCost: PersistentVolumesOverviewEntity = {
        label: TitlePVCardOverview.TOTAL_PV_COST,
        displayName: DisplayNamePVOverview.TOTAL_PV_COST,
        value: 0,
      }

      return [totalPVs, totalPVBound, totalPVUnbound, totalCost]
    }

    const clusterFilter = clusterIds?.length
      ? Prisma.sql`cpv."containerId" IN (${Prisma.join(clusterIds)})`
      : Prisma.sql`TRUE`

    const query = Prisma.sql`
      SELECT
        COUNT(*)::INT AS "totalPV",
        SUM(CASE WHEN "resourceState" = 'BOUND' THEN 1 ELSE 0 END)::INT AS "totalPVBound",
        SUM(CASE WHEN "resourceState" = 'UNBOUND' THEN 1 ELSE 0 END)::INT AS "totalPVUnbound"
      FROM
        cloud_provider_driver.container_persistent_volume cpv
      WHERE
        ${clusterFilter}
        AND cpv."isDeleted" = FALSE
    `

    const baseCountPV: BaseCountPV[] = await this.prismaService
      .connectSlaveDB()
      .$queryRaw<BaseCountPV[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    const allPvCost = await this.getAllPVCostGroupByName(providers, user.orgId)

    const allPvCostSummarize = allPvCost.reduce((acc, currentValue) => {
      return acc + currentValue.onDemandCost
    }, 0)

    const totalPVs: PersistentVolumesOverviewEntity = {
      label: TitlePVCardOverview.TOTAL_PV,
      displayName: DisplayNamePVOverview.TOTAL_PV,
      value: baseCountPV[0].totalPV,
    }

    const totalPVBound: PersistentVolumesOverviewEntity = {
      label: TitlePVCardOverview.TOTAL_PV_BOUND,
      displayName: DisplayNamePVOverview.TOTAL_PV_BOUND,
      value: baseCountPV[0].totalPVBound ? baseCountPV[0].totalPVBound : 0,
    }

    const totalPVUnbound: PersistentVolumesOverviewEntity = {
      label: TitlePVCardOverview.TOTAL_PV_UNBOUND,
      displayName: DisplayNamePVOverview.TOTAL_PV_UNBOUND,
      value: baseCountPV[0].totalPVUnbound ? baseCountPV[0].totalPVUnbound : 0,
    }

    //TODO: get total cost
    const totalCost: PersistentVolumesOverviewEntity = {
      label: TitlePVCardOverview.TOTAL_PV_COST,
      displayName: DisplayNamePVOverview.TOTAL_PV_COST,
      value: allPvCostSummarize,
    }

    return [totalPVs, totalPVBound, totalPVUnbound, totalCost]
  }

  // TODO: add documentation, and caching the result
  async describePersistentVolumes(
    describePVFilterInput: DescribePVFilterInput,
    user: CurrentUserInterface,
  ): Promise<PersistentVolumesEntity[]> {
    const { providers, status, customOrderBy } = describePVFilterInput
    const clusters = await this.getClustersWithInclude(user.orgId, providers)
    const clusterIds = clusters.map((cluster) => cluster.id)

    if (clusterIds.length === 0) {
      return []
    }

    const clusterFilter = clusterIds?.length
      ? Prisma.sql`cpv."containerId" IN (${Prisma.join(clusterIds)})`
      : Prisma.sql`TRUE`

    const statusFilter = status
      ? Prisma.sql`cpv."resourceState" = ${status}`
      : Prisma.sql`TRUE`

    const orderByQuery =
      !customOrderBy || customOrderBy?.length === 0
        ? Prisma.empty
        : Prisma.sql`ORDER BY ${Prisma.join(
            customOrderBy.map(
              (item) =>
                Prisma.sql`${Prisma.raw(item.field)} ${Prisma.raw(item.order)}`,
            ),
            ', ',
          )}`

    const query = Prisma.sql`
      SELECT
        cpv.id AS "id",
        cpv."name" AS "name",
        cpv."containerId" AS "containerId",
        c."name" AS "containerName",
        c."resourceDataId" AS "resourceDataId",
        cpv."capacity" AS "capacity",
        cpv."resourceState" AS "status",
        COUNT(cpvc.id)::INT AS "totalPVC"
      FROM
        cloud_provider_driver.container_persistent_volume cpv
        LEFT JOIN cloud_provider_driver.container c
          ON cpv."containerId" = c.id
        LEFT JOIN cloud_provider_driver.container_persistent_volume_claim cpvc
          ON cpvc."persistentVolumesId" = cpv.id
      WHERE
        ${clusterFilter}
        AND ${statusFilter}
        AND cpv."isDeleted" = FALSE
      GROUP BY
        cpv.id, cpv."name", cpv."containerId", c."name", c."resourceDataId", cpv."capacity", cpv."resourceState"
      ${orderByQuery}
    `

    const persistentVolumes: PersistentVolumesEntity[] =
      await this.prismaService
        .connectSlaveDB()
        .$queryRaw<PersistentVolumesEntity[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

    const clusterProviderMapping = {}

    clusters.forEach((cluster) => {
      clusterProviderMapping[cluster.id] =
        cluster.resourceData.jobInfo.integration.provider
    })

    return persistentVolumes.map((pv) => {
      return {
        id: pv.id,
        name: pv.name,
        containerId: pv.containerId,
        containerName: pv.containerName,
        capacity: pv.capacity,
        status: pv.status,
        resourceDataId: pv.resourceDataId,
        totalPVC: pv.totalPVC,
        provider: clusterProviderMapping[pv.containerId],
      }
    })
  }

  async describePVDetail(
    describePVDeatailArgs: DescribePVDetailInput,
    user: CurrentUserInterface,
  ): Promise<PersistentVolumeDetailEntity> {
    const { id } = describePVDeatailArgs

    const pv = await this.prismaService.containerPersistentVolume.findFirst({
      where: {
        isDeleted: false,
        id,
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
        id: true,
        name: true,
        containerId: true,
        variant: true,
        capacity: true,
        resourceState: true,
        storageClass: true,
        reclaimPolicy: true,
        accessModes: true,
        resourceCreatedTime: true,
        createdAt: true,
        cloudId: true,
        container: {
          select: {
            id: true,
            name: true,
            type: true,
            resourceData: {
              select: {
                id: true,
                jobInfo: {
                  select: {
                    integration: {
                      select: {
                        provider: true,
                        orgId: true,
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
            persistentVolumeClaim: true,
          },
        },
      },
    })

    if (!pv) {
      throw new NotFoundException(ErrorMessage.PV_NOT_FOUND)
    }

    const provider = pv?.container?.resourceData?.jobInfo?.integration
      ?.provider as CloudProvider

    return this.deserializerPersistentVolume(pv, provider, user.orgId)
  }

  private async deserializerPersistentVolume(
    pv: any,
    provider: CloudProvider,
    orgId: number,
  ): Promise<PersistentVolumeDetailEntity> {
    const pvcCount = pv?._count?.persistentVolumeClaim

    const labels = pv?.variant?.metadata?.labels

    const tags: string[] = labels
      ? Object.entries(labels).map((item) => {
          const key = item[0]
          const value = item[1]
          return `${key}=${value}`
        })
      : []

    const averageMonthlyCost = await this.getMonthlyAverageCost(pv, provider)
    const monthToDateCost = await this.getMonthToDateCost(pv)
    const potentialSaving = await this.getPotientialSavingCost(
      provider as unknown as CustomCloudProvider,
      orgId,
      pv.id,
    )

    const potentialSavingCost = potentialSaving[0]?.potentialSaving || 0

    const details: Array<AssetDetailInterface> = [
      {
        order: 1,
        title: 'Cluster Name',
        value: pv?.container?.name,
        key: 'clusterName',
      },
      {
        order: 2,
        title: 'PVC',
        value: pvcCount ? pvcCount.toString() : '0',
        key: 'pvc',
      },
      {
        order: 3,
        title: 'Capacity',
        value: pv.capacity,
        key: 'capacity',
      },
      {
        order: 4,
        title: 'Storage Class',
        value: pv.storageClass,
        key: 'storageClass',
      },
      {
        order: 5,
        title: 'Access Modes',
        value: pv.accessModes ? JSON.parse(pv.accessModes) : [],
        key: 'accessModes',
      },
      {
        order: 6,
        title: 'Reclaim Policy',
        value: pv.reclaimPolicy,
        key: 'reclaimPolicy',
      },
      {
        order: 7,
        title: 'Created On',
        value: pv.resourceCreatedTime || pv.createdAt,
        key: 'createdOn',
      },
    ]

    return {
      ...pv,
      averageMonthlyCost: averageMonthlyCost ? averageMonthlyCost : 0,
      monthToDateCost: monthToDateCost ? monthToDateCost : 0,
      assetType: ContainerType.PV,
      accruedCost: potentialSavingCost,
      details,
      provider,
      tags,
    }
  }

  async describePVCostByTimeSeries(
    describePVCostByTimeSeriesInput: DescribePVCostByTimeSeriesInput,
    user: CurrentUserInterface,
  ): Promise<PVCostByTimeSeriesEntity[]> {
    const { period, providers } = describePVCostByTimeSeriesInput

    const { orgId } = user
    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }

    const providerFilter =
      !providers || providers === CustomCloudProvider.ALL_PROVIDERS
        ? Prisma.sql`TRUE`
        : Prisma.sql`i.provider::text = ${providers}`

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const query = Prisma.sql`
          SELECT
            SUM("amountInUsd") AS "trueCost",
            SUM("onDemandCost") AS "onDemandCost",
            DATE_TRUNC('month', cd."startDate") AS "month"
          FROM
            cloud_provider_driver.cost_daily cd
            INNER JOIN cloud_provider_driver.container_persistent_volume cpv
              ON cd."cloudId"=cpv."cloudId"
            LEFT JOIN cloud_provider_driver.container container
              ON cpv."containerId"=container.id
            LEFT JOIN  cloud_provider_driver.resource_data rd
              ON container."resourceDataId"=rd.id
            LEFT JOIN cloud_provider_driver.job_info ji
              ON rd."jobInfoId" = ji.id
            LEFT JOIN cloud_provider_driver.integration i
              ON ji."integrationId" = i.id
            ${orgQuery.join}
          WHERE
            ${orgQuery.where}
            AND i."isDeleted" = FALSE
            AND cpv."isDeleted" = FALSE
            AND ${providerFilter}
            AND cd."startDate" >= ${currentPeriod.from}
            AND cd."endDate" < ${currentPeriod.to}
          GROUP BY
            month
          ORDER BY
            month ASC
        `

    const costByTimeSerieList: CostByTimeSeriesEntity[] =
      await this.prismaService
        .connectSlaveDB()
        .$queryRaw<CostByTimeSeriesEntity[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

    const lineData: PVCostByTimeSeriesEntity[] = costByTimeSerieList.map(
      (item) => {
        return {
          type: 'Cost',
          label: monthToText[item.month.getMonth() + 1],
          value: item.onDemandCost,
          date: item.month,
        }
      },
    )

    return lineData
  }

  async describePVTopNodeBySpend(
    describePVTopNodeBySpendInput: DescribePVTopNodeBySpendInput,
    user: CurrentUserInterface,
  ): Promise<PVCostByTimeSeriesEntity[]> {
    const { providers } = describePVTopNodeBySpendInput
    const { orgId } = user

    const costByPersistentVolumeName = await this.getAllPVCostGroupByName(
      providers,
      orgId,
    )

    return this.sortAndGetTopPersistentVolume(costByPersistentVolumeName)
  }

  private sortAndGetTopPersistentVolume(
    costByPersistentVolumeName: CostByPersistentVolumeNameEntity[],
  ): PVCostByTimeSeriesEntity[] {
    const sortDescCost = costByPersistentVolumeName.sort(
      (a, b) => b.onDemandCost - a.onDemandCost,
    )

    if (sortDescCost.length > topCostNodeNumber) {
      const top5Cost = sortDescCost.slice(0, topCostNodeNumber)

      const otherCost = sortDescCost.slice(topCostNodeNumber).reduce(
        (acc, currentValue) => {
          return {
            onDemandCost: acc.onDemandCost + currentValue.onDemandCost,
            trueCost: acc.trueCost + currentValue.trueCost,
            persistentVolumeName: 'Other',
          }
        },
        {
          onDemandCost: 0,
          trueCost: 0,
          persistentVolumeName: 'Other',
        },
      )

      return top5Cost.concat(otherCost).map((item) => {
        return {
          type: item.persistentVolumeName,
          label: item.persistentVolumeName,
          value: item.onDemandCost,
        }
      })
    }

    return sortDescCost.map((item) => {
      return {
        type: item.persistentVolumeName,
        label: item.persistentVolumeName,
        value: item.onDemandCost,
      }
    })
  }

  async describePVPotentialSavings(
    describePVPotentialSavingsInput: DescribePVPotentialSavingsInput,
    user: CurrentUserInterface,
  ): Promise<PVPotentialSavingsEntity[]> {
    const { providers } = describePVPotentialSavingsInput
    const { orgId } = user

    const monthlyAverageCost = await this.getMonthlyAverageCostThroughCostDaily(
      providers,
      orgId,
    )

    const averageCost = monthlyAverageCost
      ? monthlyAverageCost.monthlyAverageCost
      : 0

    const pvPotentialSavingResponse = await this.getPotientialSavingCost(
      providers,
      orgId,
    )

    const potientialSavingCost =
      pvPotentialSavingResponse[0]?.potentialSaving || 0
    const totalRecommendation = pvPotentialSavingResponse[0]?.count || 0

    const percentage =
      (potientialSavingCost /
        (averageCost * monthlyAverageCost.numberOfMonths)) *
      100

    const lineData: PVPotentialSavingsEntity[] = [
      {
        avgCost: averageCost,
        potentialSaving: potientialSavingCost,
        percentage: percentage,
        totalRecommendation: totalRecommendation,
      },
    ]

    return lineData
  }

  private async getAllPVCostGroupByName(
    providers: CustomCloudProvider,
    orgId: number,
    id?: number,
  ): Promise<CostByPersistentVolumeNameEntity[]> {
    const providerFilter =
      !providers || providers === CustomCloudProvider.ALL_PROVIDERS
        ? Prisma.sql`TRUE`
        : Prisma.sql`i.provider::text = ${providers}`

    const idFilter = id ? Prisma.sql`cpv.id = ${id}` : Prisma.sql`TRUE`

    const yesterday = moment().utc().subtract(1, 'day').toDate()
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const query = Prisma.sql`
        SELECT
          SUM("amountInUsd") AS "trueCost",
          SUM("onDemandCost") AS "onDemandCost",
          cpv."name" AS "persistentVolumeName"
        FROM
          cloud_provider_driver.cost_daily cd
          INNER JOIN cloud_provider_driver.container_persistent_volume cpv
            ON cd."cloudId"=cpv."cloudId"
          LEFT JOIN cloud_provider_driver.container container
            ON cpv."containerId"=container.id
          LEFT JOIN  cloud_provider_driver.resource_data rd
            ON container."resourceDataId"=rd.id
          LEFT JOIN cloud_provider_driver.job_info ji
            ON rd."jobInfoId" = ji.id
          LEFT JOIN cloud_provider_driver.integration i
            ON ji."integrationId" = i.id
          ${orgQuery.join}
        WHERE
          ${orgQuery.where}
          AND i."isDeleted" = FALSE
          AND cpv."isDeleted" = FALSE
          AND ${providerFilter}
          AND ${idFilter}
          AND cd."startDate" < ${yesterday}
        GROUP BY
          "persistentVolumeName"
      `

    const costByPersistentVolumeName: CostByPersistentVolumeNameEntity[] =
      await this.prismaService
        .connectSlaveDB()
        .$queryRaw<CostByPersistentVolumeNameEntity[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })
    return costByPersistentVolumeName
  }

  private async getMonthlyAverageCost(
    persistentVolume,
    provider: CloudProvider,
    // period: number = 3,
  ): Promise<number> {
    // Check provider
    switch (provider) {
      case CloudProvider.AWS:
        return await this.getMonthlyAverageCostThroughResourceDataCost(
          persistentVolume,
        )
      case CloudProvider.AZURE:
        return await this.getMonthlyAverageCostThroughResourceDataCost(
          persistentVolume,
        )
      case CloudProvider.GCP:
        return await this.getMonthlyAverageCostThroughResourceDataCost(
          persistentVolume,
        )
      default:
        this.logger.error(`Provider ${provider} is not supported`)
        return undefined
    }
  }

  private async getPotientialSavingCost(
    provider: CustomCloudProvider,
    orgId: number,
    persistentVolumeId?: number,
  ): Promise<{ potentialSaving: number; count: number }[]> {
    const providerFilter =
      !provider || provider === CustomCloudProvider.ALL_PROVIDERS
        ? Prisma.sql`TRUE`
        : Prisma.sql`i.provider::text = ${provider}`

    const persistentVolumesFilter = persistentVolumeId
      ? Prisma.sql`cpv.id = ${persistentVolumeId}`
      : Prisma.sql`TRUE`

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const query = Prisma.sql`
        SELECT
          SUM(rc."potentialSaving") AS "potentialSaving",
          COUNT(1)::INT AS "count"
        FROM
          cloud_provider_driver.recommendation rc
          INNER JOIN cloud_provider_driver.resource_data rd
            ON rd.id = rc."resourceDataId"
          INNER JOIN cloud_provider_driver.container_persistent_volume cpv
            ON cpv."cloudId" = rd."cloudId"
          LEFT JOIN cloud_provider_driver.job_info ji
            ON rc."jobInfoId" = ji.id
          LEFT JOIN cloud_provider_driver.integration i
            ON ji."integrationId" = i.id
          ${orgQuery.join}
        WHERE
          ${orgQuery.where}
          AND rc."isDeleted" = FALSE
          AND cpv."isDeleted" = FALSE
          AND ${persistentVolumesFilter}
          AND ${providerFilter}
      `

    return this.prismaService
      .connectSlaveDB()
      .$queryRaw<{ potentialSaving: number; count: number }[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
  }

  private async getMonthlyAverageCostThroughResourceDataCost(
    persistentVolume,
  ): Promise<number> {
    const { id } = persistentVolume

    const yesterday = moment().utc().subtract(1, 'day').toDate()

    const query = Prisma.sql`
          SELECT
            SUM("amountInUsd") AS "trueCost",
            SUM("onDemandCost") AS "onDemandCost",
            DATE_TRUNC('month', cd."startDate") AS "month"
          FROM
            cloud_provider_driver.cost_daily cd
          INNER JOIN cloud_provider_driver.container_persistent_volume cpv
            ON cd."cloudId"=cpv."cloudId"
          WHERE
            cpv."id" = ${id}
            AND cpv."isDeleted" = FALSE
            AND cd."startDate" < ${yesterday}
          GROUP BY
            month
          ORDER BY
            month ASC
        `

    const costGroupByMonthList: CostByTimeSeriesEntity[] =
      await this.prismaService
        .connectSlaveDB()
        .$queryRaw<CostByTimeSeriesEntity[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

    const monthlyAverageCost = costGroupByMonthList?.length
      ? costGroupByMonthList.reduce((acc, currentValue) => {
          return acc + currentValue.onDemandCost
        }, 0) / costGroupByMonthList.length
      : 0
    return monthlyAverageCost
  }

  private async getMonthlyAverageCostThroughCostDaily(
    providers: CustomCloudProvider,
    orgId: number,
  ): Promise<{ monthlyAverageCost: number; numberOfMonths: number }> {
    const yesterday = moment().utc().subtract(1, 'day').toDate()

    const providerFilter =
      !providers || providers === CustomCloudProvider.ALL_PROVIDERS
        ? Prisma.sql`TRUE`
        : Prisma.sql`i.provider::text = ${providers}`

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)

    const query = Prisma.sql`
          SELECT
            SUM("amountInUsd") AS "trueCost",
            SUM("onDemandCost") AS "onDemandCost",
            DATE_TRUNC('month', cd."startDate") AS "month"
          FROM
            cloud_provider_driver.cost_daily cd
            INNER JOIN cloud_provider_driver.container_persistent_volume cpv
              ON cd."cloudId"=cpv."cloudId"
            LEFT JOIN cloud_provider_driver.container container
              ON cpv."containerId"=container.id
            LEFT JOIN  cloud_provider_driver.resource_data rd
              ON container."resourceDataId"=rd.id
            LEFT JOIN cloud_provider_driver.job_info ji
              ON rd."jobInfoId" = ji.id
            LEFT JOIN cloud_provider_driver.integration i
              ON ji."integrationId" = i.id
            ${orgQuery.join}
          WHERE
            ${orgQuery.where}
            AND cd."startDate" < ${yesterday}
            AND i."isDeleted" = FALSE
            AND cpv."isDeleted" = FALSE
            AND ${providerFilter}
          GROUP BY
            month
          ORDER BY
            month ASC
        `

    const costGroupByMonthList: CostByTimeSeriesEntity[] =
      await this.prismaService
        .connectSlaveDB()
        .$queryRaw<CostByTimeSeriesEntity[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

    const monthlyAverageCost = costGroupByMonthList?.length
      ? costGroupByMonthList.reduce((acc, currentValue) => {
          return acc + currentValue.onDemandCost
        }, 0) / costGroupByMonthList.length
      : 0

    return { monthlyAverageCost, numberOfMonths: costGroupByMonthList.length }
  }

  private async getMonthToDateCost(persistentVolume): Promise<number> {
    // get first day of this month
    const firstDayOfThisMonth = moment().utc().startOf('month').toDate()
    const yesterday = moment().utc().subtract(1, 'day').toDate()

    try {
      const mtdCost = await this.prismaService.costDaily.aggregate({
        where: {
          cloudId: persistentVolume.cloudId,
          startDate: {
            gte: firstDayOfThisMonth,
            lte: yesterday,
          },
          jobInfo: {
            integration: {
              id: persistentVolume.container.resourceData.jobInfo.id,
              isDeleted: false,
            },
          },
        },
        _sum: {
          onDemandCost: true,
        },
      })
      const cost = mtdCost?._sum.onDemandCost || 0

      return cost
    } catch (e) {
      this.logger.error(e)
      return undefined
    }
  }

  // TODO: add documentation, and caching the result
  async describePVCsOverview(
    describePVInput: DescribePVInput,
    user: CurrentUserInterface,
  ): Promise<Array<PersistentVolumesOverviewEntity>> {
    const { providers } = describePVInput

    const clusters = await this.getClustersNoInclude(user.orgId, providers)

    const clusterIds = clusters.map((cluster) => cluster.id)

    if (!clusterIds.length) {
      const totalPVs: PersistentVolumesOverviewEntity = {
        label: TitlePVCsCardOverview.TOTAL_PVC,
        displayName: DisplayNamePVCsOverview.TOTAL_PVC,
        value: 0,
      }

      const totalPVBound: PersistentVolumesOverviewEntity = {
        label: TitlePVCsCardOverview.TOTAL_PVC_CLAIM,
        displayName: DisplayNamePVCsOverview.TOTAL_PVC_CLAIM,
        value: 0,
      }

      const totalPVUnbound: PersistentVolumesOverviewEntity = {
        label: TitlePVCsCardOverview.TOTAL_PVC_UNCLAIM,
        displayName: DisplayNamePVCsOverview.TOTAL_PVC_UNCLAIM,
        value: 0,
      }

      //TODO: get total cost
      const totalCost: PersistentVolumesOverviewEntity = {
        label: 'totalCost',
        displayName: 'TotalCost',
        value: 0,
      }

      return [totalPVs, totalPVBound, totalPVUnbound, totalCost]
    }
    const clusterFilter = Prisma.sql`cpvc."containerId" IN (${Prisma.join(
      clusterIds,
    )})`

    const query = Prisma.sql`
      SELECT
        COUNT(*)::INT AS "totalPV",
        SUM(CASE WHEN "resourceState" = 'BOUND' THEN 1 ELSE 0 END)::INT AS "totalPVBound",
        SUM(CASE WHEN "resourceState" = 'UNBOUND' THEN 1 ELSE 0 END)::INT AS "totalPVUnbound"
      FROM
        cloud_provider_driver.container_persistent_volume_claim cpvc
      WHERE
        ${clusterFilter}
        AND cpvc."isDeleted" = FALSE
    `

    const baseCountPVC: BaseCountPV[] = await this.prismaService
      .connectSlaveDB()
      .$queryRaw<BaseCountPV[]>(query)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    const totalPVs: PersistentVolumesOverviewEntity = {
      label: TitlePVCardOverview.TOTAL_PV,
      displayName: DisplayNamePVOverview.TOTAL_PV,
      value: baseCountPVC[0].totalPV,
    }

    const totalPVBound: PersistentVolumesOverviewEntity = {
      label: TitlePVCardOverview.TOTAL_PV_BOUND,
      displayName: DisplayNamePVOverview.TOTAL_PV_BOUND,
      value: baseCountPVC[0].totalPVBound ? baseCountPVC[0].totalPVBound : 0,
    }

    const totalPVUnbound: PersistentVolumesOverviewEntity = {
      label: TitlePVCardOverview.TOTAL_PV_UNBOUND,
      displayName: DisplayNamePVOverview.TOTAL_PV_UNBOUND,
      value: baseCountPVC[0].totalPVUnbound
        ? baseCountPVC[0].totalPVUnbound
        : 0,
    }

    //TODO: get total cost
    const totalCost: PersistentVolumesOverviewEntity = {
      label: 'totalCost',
      displayName: 'TotalCost',
      value: 0,
    }

    return [totalPVs, totalPVBound, totalPVUnbound, totalCost]
  }

  // TODO: add documentation, and caching the result
  async describePVCs(
    describePVFilterInput: DescribePVFilterInput,
    user: CurrentUserInterface,
  ): Promise<PersistentVolumesClaimEntity[]> {
    const { providers, status } = describePVFilterInput

    const baseWhereCondition = {
      isDeleted: false,
      resourceData: {
        isDeleted: false,
        jobInfo: {
          integration: {
            isDeleted: false,
            orgId: user.orgId,
            provider: undefined,
          },
        },
      },
    }
    if (providers && providers !== CustomCloudProvider.ALL_PROVIDERS) {
      baseWhereCondition.resourceData.jobInfo.integration.provider = providers
    }
    const clusters = await this.getClustersWithInclude(user.orgId, providers)

    const clusterIds = clusters.map((cluster) => cluster.id)

    if (clusterIds.length === 0) {
      return []
    }

    const clusterFilter = Prisma.sql`cpvc."containerId" IN (${Prisma.join(
      clusterIds,
    )})`

    const statusFilter = status
      ? Prisma.sql`cpvc."resourceState" = ${status}`
      : Prisma.sql`TRUE`

    const query = Prisma.sql`
      SELECT
        cpvc.id AS "id",
        cpvc."name" AS "name",
        c."id" AS "containerId",
        c."name" AS "containerName",
        cn."id" AS "containerNamespaceId",
        cn."name" AS "containerNamespaceName",
        cpvc."persistentVolumesId" AS "pvId",
        cpv."name" AS "pvName",
        cpvc."capacity" AS "capacity",
        cpvc."resourceState" AS "status"
      FROM
        cloud_provider_driver.container_persistent_volume_claim cpvc
      LEFT JOIN cloud_provider_driver.container c
        ON cpvc."containerId" = c.id
      LEFT JOIN cloud_provider_driver.container_namespace cn
        ON cpvc."containerNamespaceId" = cn.id
      LEFT JOIN cloud_provider_driver.container_persistent_volume cpv
        ON cpvc."persistentVolumesId" = cpv.id
      WHERE
        ${clusterFilter}
        AND ${statusFilter}
        AND cpvc."isDeleted" = FALSE
    `

    const persistentVolumesClaims: PersistentVolumesClaimEntity[] =
      await this.prismaService
        .connectSlaveDB()
        .$queryRaw<PersistentVolumesClaimEntity[]>(query)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        })

    const clusterProviderMapping = {}
    clusters.forEach((cluster) => {
      clusterProviderMapping[cluster.id] =
        cluster.resourceData.jobInfo.integration.provider
    })

    return persistentVolumesClaims.map((pvc) => {
      return {
        id: pvc.id,
        name: pvc.name,
        containerId: pvc.containerId,
        containerName: pvc.containerName,
        pvId: pvc.pvId,
        pvName: pvc.pvName,
        containerNamespaceId: pvc.containerNamespaceId,
        containerNamespaceName: pvc.containerNamespaceName,
        capacity: pvc.capacity,
        status:
          pvc.status === ResourceState.BOUND
            ? ResourceState.CLAIMED
            : ResourceState.UNCLAIMED,
        provider: clusterProviderMapping[pvc.containerId],
      }
    })
  }

  // TODO: add documentation
  async describePVCDetail(
    describePVClaimDetailArgs: DescribePVClaimDetailInput,
    user: CurrentUserInterface,
  ): Promise<PersistentVolumeClaimDetailEntity> {
    const { id } = describePVClaimDetailArgs
    const { orgId } = user
    const pvc =
      await this.prismaService.containerPersistentVolumeClaim.findFirst({
        where: {
          isDeleted: false,
          id,
          container: {
            resourceData: {
              jobInfo: {
                integration: {
                  orgId,
                  isDeleted: false,
                },
              },
            },
          },
        },
        select: {
          id: true,
          name: true,
          containerId: true,
          capacity: true,
          variant: true,
          resourceState: true,
          storageClass: true,
          reclaimPolicy: true,
          accessModes: true,
          resourceCreatedTime: true,
          createdAt: true,
          cloudId: true,
          container: {
            select: {
              id: true,
              name: true,
              type: true,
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
          containerNamespace: {
            select: {
              id: true,
              name: true,
            },
          },
          persistentVolumes: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      })

    if (!pvc) {
      throw new NotFoundException(ErrorMessage.PVC_NOT_FOUND)
    }

    return this.deserializerPersistentVolumeClaim(pvc)
  }

  private deserializerPersistentVolumeClaim(pvc) {
    const provider =
      pvc?.container?.resourceData?.jobInfo?.integration?.provider
    pvc.containerPV = pvc.persistentVolumes
    delete pvc.persistentVolumes
    pvc.resourceState =
      pvc.resourceState === ResourceState.BOUND
        ? ResourceState.CLAIMED
        : ResourceState.UNCLAIMED

    const labels = pvc?.variant?.metadata?.labels

    const tags: string[] = labels
      ? Object.entries(labels).map((item) => {
          const key = item[0]
          const value = item[1]
          return `${key}=${value}`
        })
      : []

    const details: Array<AssetDetailInterface> = [
      {
        order: 1,
        title: 'Cluster Name',
        value: pvc?.container?.name,
        key: 'clusterName',
      },
      {
        order: 2,
        title: 'PV Name',
        value: pvc?.containerPV?.name,
        key: 'pvName',
      },
      {
        order: 3,
        title: 'Namespace',
        value: pvc?.containerNamespace?.name,
        key: 'namespace',
      },
      {
        order: 4,
        title: 'Storage Class',
        value: pvc?.storageClass,
        key: 'storageClass',
      },
      {
        order: 5,
        title: 'Access Modes',
        value: pvc?.accessModes ? JSON.parse(pvc.accessModes) : [],
        key: 'accessModes',
      },
      {
        order: 6,
        title: 'Reclaim Policy',
        value: pvc?.reclaimPolicy,
        key: 'reclaimPolicy',
      },
      {
        order: 7,
        title: 'Created On',
        value: pvc?.resourceCreatedTime || pvc?.createdAt,
        key: 'createdOn',
      },
    ]
    return {
      ...pvc,
      assetType: ContainerType.PVC,
      accruedCost: null,
      tags,
      details,
      provider,
    }
  }
}
