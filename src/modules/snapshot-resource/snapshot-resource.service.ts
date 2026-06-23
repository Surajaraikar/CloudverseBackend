import moment from 'moment'
import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { AssetTaggingHelper } from '@common/helpers/asset-tagging.helper'
import { Prisma, ReportDefinitionFilterType } from '@prisma/client'
import { PrismaUtils } from '@utils'
import { IntegrationInfo } from '../../common/types/integration-info'

const DEFAULT_PAGE_SIZE = 3000
@Injectable()
export class SnapshotResourceService {
  private readonly logger = new Logger(SnapshotResourceService.name)
  constructor(private readonly prisma: PrismaService) {}

  public async snapshotResource(
    date: Date,
    intergrationId?: number,
    orgId?: number,
  ) {
    const start = Date.now()

    this.logger.log('START - Syncing snapshot resource')

    const activeIntegrations = await this.prisma.integration.findMany({
      where: {
        isDeleted: false,
        id: intergrationId ? intergrationId : undefined,
        orgId: orgId ? orgId : undefined,
      },
      select: {
        id: true,
        orgId: true,
      },
    })

    for (const [i, integration] of activeIntegrations.entries()) {
      const start = Date.now()

      const totalIntegrations = activeIntegrations.length

      this.logger.log(
        `START - Syncing snapshot resource for integration ${
          integration.id
        } - [${i + 1}/${totalIntegrations}]`,
      )

      await this.snapshotResourcePerIntegration(
        date,
        integration as IntegrationInfo,
      )

      await this.syncSnapshotResourceCostPerIntegration(
        moment(date).utc().subtract(1, 'day').toDate(),
        integration.id,
      )

      this.logger.log(
        `END - Syncing snapshot resource for integration ${integration.id} - ${
          (Date.now() - start) / 1000
        }s`,
      )
    }

    this.logger.log(
      `END - Syncing snapshot resource - ${(Date.now() - start) / 1000}s`,
    )
  }

  private async snapshotResourcePerIntegrationCostDaily(
    integrationId: number,
    cloudIds: string[],
    startDate: Date,
    endDate: Date,
  ) {
    let cloudIdsWhereRaw = ''
    if (cloudIds?.length) {
      const listCloudIds = cloudIds.map(
        (item) => `('${item.toLowerCase().replace("'", "''")}')`,
      )
      cloudIdsWhereRaw = `
        AND EXISTS (
          SELECT 1
          FROM (
              VALUES ${listCloudIds.join(', ')}
          ) AS list_cloud (id)
          where list_cloud.id = LOWER(cd."cloudId")
        )
      `
    }
    const rawQuery = `
    SELECT cd."cloudId", SUM(cd."amountInUsd") as _sum
    FROM cloud_provider_driver.cost_daily cd
    LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
    WHERE
    ji."integrationId" = ${integrationId}
    AND cd."startDate" >= '${startDate.toISOString()}'
    AND cd."startDate" <= '${endDate.toISOString()}'
    ${cloudIdsWhereRaw}
    group by cd."cloudId"
    `
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
        rawQuery,
      )
    return result.map((item: any) => ({
      cloudId: item.cloudId,
      _sum: {
        amountInUsd: item._sum,
      },
    }))
  }

  public async snapshotResourcePerIntegration(
    date: Date,
    integration: IntegrationInfo,
  ) {
    // Pagination
    const query: Prisma.ResourceDataFindManyArgs = {
      where: {
        jobInfo: {
          integration: {
            id: integration.id,
          },
        },
        isDeleted: false,
      },
      select: {
        id: true,
        cloudId: true,
        name: true,
        resourceState: true,
        accruedCost: true,
        jobInfo: {
          select: {
            resourceType: true,
          },
        },
        zoneId: true,
        regionId: true,
      },
    }

    const count = await this.prisma.resourceData.count({
      where: query.where,
    })

    let currentPage = 0

    while (currentPage * DEFAULT_PAGE_SIZE < count) {
      const resources = await this.prisma.resourceData.findMany({
        ...query,
        skip: currentPage * DEFAULT_PAGE_SIZE,
        take: DEFAULT_PAGE_SIZE,
      })

      await this.snapshotResourcePagination(resources, date, integration)
      currentPage++
    }
  }

  public async snapshotResourcePagination(
    resources: any[],
    date: Date,
    integration: IntegrationInfo,
  ) {
    const start = Date.now()

    this.logger.log(
      `Syncing ${resources.length} snapshot resources for integration ${integration.id}, count: ${resources.length} `,
    )

    const startDate = moment(date).utc().startOf('day')
    const endDate = startDate.clone().add(1, 'days').startOf('day')
    const cloudIds = resources.map((r) => r.cloudId)

    const todayCost = await this.snapshotResourcePerIntegrationCostDaily(
      integration.id,
      cloudIds,
      startDate.toDate(),
      endDate.toDate(),
    )

    // Map daily cost to resources
    const todayCostMapping = {}

    todayCost.forEach((c) => {
      todayCostMapping[c.cloudId] = c._sum.amountInUsd
    })

    const yesterdayCost = await this.snapshotResourcePerIntegrationCostDaily(
      integration.id,
      cloudIds,
      startDate.subtract(1, 'day').toDate(),
      endDate.subtract(1, 'day').toDate(),
    )

    // Map yesterday cost to resources
    const yesterdayCostMapping = {}

    yesterdayCost.forEach((c) => {
      yesterdayCostMapping[c.cloudId] = c._sum.amountInUsd
    })

    const snapshotDay = moment(date).utc().startOf('day')
    // Delete old snapshot
    try {
      await this.prisma.snapshotResource.deleteMany({
        where: {
          date: snapshotDay.toDate(),
          integrationId: integration.id,
        },
      })
    } catch (error) {
      this.logger.error(
        'Error while deleting old snapshot resource: ',
        error.message,
      )
    }

    // Create snapshot
    try {
      const snap = await this.prisma.snapshotResource.createMany({
        data: resources.map((r) => {
          // Use lowercase since AZURE use lowercase to store cost
          const costCloudId = r.cloudId.toLowerCase()

          return {
            orgId: integration.orgId,
            resourceDataId: r.id,
            cloudId: r.cloudId,
            name: r.name,
            resourceState: r.resourceState,
            resourceType: r.jobInfo.resourceType.label,
            resourceTypeName: r.jobInfo.resourceType.name,
            integrationId: integration.id,
            dailyCost: todayCostMapping[costCloudId] || 0,
            costDiff:
              (todayCostMapping[costCloudId] || 0) -
              (yesterdayCostMapping[costCloudId] || 0),
            accruedCost: r.accruedCost,
            zoneId: r.zoneId,
            regionId: r.regionId,
            costUnit: CurrencyUnit.USD,
            date: snapshotDay.toDate(),
          }
        }),
        skipDuplicates: true,
      })

      this.logger.log(
        `Created ${snap.count} snapshot resource for integration ${
          integration.id
        } - ${(Date.now() - start) / 1000} s`,
      )
    } catch (error) {
      this.logger.error(`Error while creating snapshot resource, ${error} `)
    }
  }

  private async syncSnapshotResourceCostPerIntegrationCostDaily(
    integrationId: number,
    cloudIds: string[],
    date: Date,
  ) {
    let cloudIdsWhereRaw = ''
    if (cloudIds?.length) {
      const listCloudIds = cloudIds.map((item) => `('${item.toLowerCase()}')`)
      cloudIdsWhereRaw = `
        AND EXISTS(
      SELECT 1
          FROM(
        VALUES ${listCloudIds.join(', ')}
      ) AS list_cloud(id)
          where list_cloud.id = LOWER(cd."cloudId")
    )
      `
    }
    const rawQuery = `
    SELECT cd."cloudId", SUM(cd."amountInUsd") as _sum
    FROM cloud_provider_driver.cost_daily cd
    LEFT JOIN cloud_provider_driver.job_info ji ON ji.id = cd."jobInfoId"
    WHERE
    ji."integrationId" = ${integrationId}
    AND cd."startDate" = '${date.toISOString()}'
    ${cloudIdsWhereRaw}
    group by cd."cloudId"
    `
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
        rawQuery,
      )
    return result.map((item: any) => ({
      cloudId: item.cloudId,
      _sum: {
        amountInUsd: item._sum,
      },
    }))
  }

  public async syncSnapshotResourceCostPerIntegration(
    date: Date,
    integrationId: number,
  ) {
    this.logger.log(`Syncing snapshot cost for integration ${integrationId}`)

    const query = {
      where: {
        date: date,
        integrationId: integrationId,
      },
      select: {
        id: true,
        cloudId: true,
      },
    }

    const count = await this.prisma.snapshotResource.count({
      where: query.where,
    })

    let currentPage = 0

    while (currentPage * DEFAULT_PAGE_SIZE < count) {
      const resources = await this.prisma.snapshotResource.findMany({
        ...query,
        skip: currentPage * DEFAULT_PAGE_SIZE,
        take: DEFAULT_PAGE_SIZE,
      })

      await this.syncSnapshotResourceCostPerIntegrationPagination(
        date,
        integrationId,
        resources,
      )

      currentPage++
    }
  }

  async syncSnapshotResourceCostPerIntegrationPagination(
    date: Date,
    integrationId: number,
    snapshotResources: any[],
  ) {
    this.logger.log(
      `Found ${
        snapshotResources.length
      } snapshot resources of integration ${integrationId} in date ${date.toISOString()} `,
    )

    const start = Date.now()
    const cloudIds = snapshotResources.map((r) => r.cloudId)

    const costToUpdate =
      await this.syncSnapshotResourceCostPerIntegrationCostDaily(
        integrationId,
        cloudIds,
        date,
      )

    const costMapping = {}

    costToUpdate.forEach((c) => {
      costMapping[c.cloudId] = c._sum.amountInUsd
    })

    // Cost of the day before
    const costOfTheDayBefore =
      await this.syncSnapshotResourceCostPerIntegrationCostDaily(
        integrationId,
        cloudIds,
        moment(date).subtract(1, 'day').toDate(),
      )

    const costOfTheDayBeforeMapping = {}

    costOfTheDayBefore.forEach((c) => {
      costOfTheDayBeforeMapping[c.cloudId] = c._sum.amountInUsd
    })

    // Update cost
    const trans = snapshotResources
      .filter(
        (item) =>
          costMapping[item.cloudId?.toLowerCase()] !== undefined &&
          costMapping[item.cloudId?.toLowerCase()] !== null,
      )
      .map((r) => {
        const costCloudId = (r.cloudId || '').toLowerCase()
        return this.prisma.snapshotResource.update({
          where: {
            id: r.id,
          },
          data: {
            dailyCost: costMapping[costCloudId] || 0,
            costDiff:
              (costMapping[costCloudId] || 0) -
              (costOfTheDayBeforeMapping[costCloudId] || 0),
          },
        })
      })

    await this.prisma.connectMasterDB().$transaction(trans)

    this.logger.log(
      `Updated snapshot count ${
        trans.length
      } of integration ${integrationId} - ${(Date.now() - start) / 1000} s`,
    )
  }

  public async snapshotResourceCost(date: Date) {
    const activeIntegrations = await this.prisma.integration.findMany({
      where: {
        isDeleted: false,
      },
      select: {
        id: true,
      },
    })
    this.logger.log(`Found ${activeIntegrations.length} active integrations`)

    await Promise.all(
      activeIntegrations.map(async (item) => {
        await this.syncSnapshotResourceCostPerIntegration(date, item.id)
      }),
    )
  }

  // Snapshotted untagged resources
  public async findAllUntaggedResources(
    orgId: number,
    query: {
      scopeFilter?: Record<any, any>[]
      excludeAssets?: number[]
      fromDate?: Date
      toDate?: Date
    },
    date?: Date,
  ) {
    const { scopeFilter, excludeAssets } = query
    let { fromDate, toDate } = query

    if (date && !(fromDate || fromDate)) {
      fromDate = date
      toDate = date
    }
    const userTaggedResourceIds = await this.getUserTaggedResourcesIds(
      orgId,
      fromDate,
      toDate,
    )
    query.excludeAssets = userTaggedResourceIds.concat(excludeAssets || [])
    // Query all snapshot resource data base on query condition
    const where: Prisma.SnapshotResourceWhereInput = {
      AND: [
        {
          resourceData: {
            jobInfo: {
              is: {
                integration: {
                  orgId,
                  isDeleted: false, // won't use data from deleted cloud account integration
                },
              },
            },
          },
        },
        {
          // TODO: perform test scenario that "excludeAssets" has size > 32767 (2^15 - 1)
          id: {
            notIn: query.excludeAssets?.length > 0 ? query.excludeAssets : [],
          },
        },
        {
          date: {
            lte: toDate,
            gte: fromDate,
          },
        },
        ...(await this.buildScopeFilterQuery(scopeFilter)),
      ],
    }
    const include: Prisma.SnapshotResourceInclude = {
      resourceData: {
        select: {
          jobInfo: {
            include: {
              resourceType: true,
              integration: true,
            },
          },
          resourceCreatedTime: true,
          createdAt: true,
          name: true,
          region: true,
          cloudId: true,
          resourceState: true,
        },
      },
    }

    const assets = await this.prisma.snapshotResource.findMany({
      where,
      include,
    })

    return assets
  }

  // privates
  /**
   * For reporting framework, scope filter to query on snapshot resource table
   * @param filters
   * @param orgId
   * @returns
   */
  private async buildScopeFilterQuery(
    filters: Record<any, any>[],
  ): Promise<any[]> {
    if (!filters?.length) return []
    const prismaFilters = await Promise.all(
      filters.map(async (scope) => {
        const { type, operator, values } = scope
        const prismaOperator =
          PrismaUtils.convertRawOperatorToPrismaOperator(operator)
        switch (type) {
          case ReportDefinitionFilterType.ACCOUNT: {
            return {
              integrationId: {
                [prismaOperator]: values?.map((i) => Number.parseInt(i, 10)),
              },
            }
          }
          case ReportDefinitionFilterType.PROVIDER: {
            return {
              integration: {
                provider: { [prismaOperator]: values },
              },
            }
          }
          case ReportDefinitionFilterType.REGION: {
            return {
              regionId: {
                [prismaOperator]: values,
              },
            }
          }
          case ReportDefinitionFilterType.AZ: {
            return {
              zoneId: {
                [prismaOperator]: values,
              },
            }
          }
          case ReportDefinitionFilterType.CATEGORY: {
            return {
              resourceType: {
                [prismaOperator]: values,
              },
            }
          }
          case ReportDefinitionFilterType.PRODUCT: {
            // TODO: Implement this
            this.logger.warn(
              'Implement Product perspective scope filter query builder',
            )
            return {}
          }
          case ReportDefinitionFilterType.CUSTOMER: {
            // TODO: Implement this
            this.logger.warn(
              'Implement Customer perspective scope filter query builder',
            )
            return {}
          }
          default:
            return {}
        }
      }),
    )
    this.logger.log(
      '🚀 ~ file: snapshot-resource.service.ts:406 ~ SnapshotResourceService ~ prismaFilters:',
      JSON.stringify(prismaFilters, null, 2),
    )
    return prismaFilters
  }
  private async getUserTaggedResourcesIds(
    orgId: number,
    fromDate: Date,
    toDate: Date,
  ) {
    // TODO: Find in tag_mapping table
    const cvtTagKeys = AssetTaggingHelper.getCloudVerseTagKeys()
    const taggedResources = await this.prisma.snapshotTagMapping.findMany({
      select: {
        resourceDataId: true,
        tagId: true,
        date: true,
      },
      where: {
        date: {
          gte: moment.utc(fromDate).startOf('date').toDate(),
          lt: moment.utc(toDate).startOf('date').add(1, 'day').toDate(),
        },
        tag: {
          orgId,
          key: {
            notIn: cvtTagKeys,
          },
        },
      },
    })
    const res = taggedResources.map((item) => item.resourceDataId)
    return res
  }
}
