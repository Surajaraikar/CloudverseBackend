import { TagType } from '../../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { CostInterface } from '../../../common/interfaces/cost-daily.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { VALID_INTEGRATION_WHERE } from '../../../common/constants/queries/integration.query'
import { CostMonthlyAggregateArgs } from '../../../@generated/prisma-nestjs-graphql/cost-monthly/cost-monthly-aggregate.args'
import { CostWeeklyAggregateArgs } from '../../../@generated/prisma-nestjs-graphql/cost-weekly/cost-weekly-aggregate.args'
import { CostQuarterlyAggregateArgs } from '../../../@generated/prisma-nestjs-graphql/cost-quarterly/cost-quarterly-aggregate.args'
import { CostGroupByEnum } from '../../../common/enums/cost-groupby.enum'
import { BadRequestException, Logger } from '@nestjs/common'
import { CostSumModel } from './dto/cost-sum.model'
import { CostOrderByDto } from './dto/cost-orderby.dto'
import { CostDailyAggregateArgs } from '../../../@generated/prisma-nestjs-graphql/cost-daily/cost-daily-aggregate.args'
import DateUtil from '../../../utils/date.util'
import { CloudTagUtils } from '../../../utils'
import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { Prisma } from '@prisma/client'
import { ForecastCostInput } from './dto/forecast-cost.input'
import { DateRange } from '@common/entities/date-range.entity'
import { SumCostDto } from './dto/sum-cost.dto'
import IntegrationUtils from '@utils/integration.utils'

export abstract class CostBase<T extends CostInterface> {
  prisma: PrismaService
  constructor(prisma: any) {
    this.prisma = prisma
  }

  protected logger = new Logger(this.constructor.name)

  async sum(orgId: number, dto: SumCostDto): Promise<CostSumModel[]> {
    switch (dto.groupBy) {
      case CostGroupByEnum.REGION_NAME: {
        return await this.getSumByRegion(orgId, dto)
      }
      case CostGroupByEnum.INTEGRATION_ID: {
        return await this.getSumByIntegration(orgId, dto)
      }
      case CostGroupByEnum.PROVIDER: {
        return await this.getSumByProvider(orgId, dto)
      }
      case CostGroupByEnum.RESOURCE_ID: {
        return await this.getSumByResourceId(orgId, dto)
      }
      case CostGroupByEnum.RESOURCE_TYPE: {
        return await this.getSumByResourceType(orgId, dto)
      }
      case CostGroupByEnum.DEPARTMENT: {
        return await this.getSumByDepartment(orgId, dto)
      }
      case CostGroupByEnum.ZONE_ID: {
        return await this.getSumByZone(orgId, dto)
      }
      default:
        throw new BadRequestException(`Invalid group by: ${dto.groupBy}.`)
    }
  }

  abstract getSumByRegion(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]>

  abstract getSumByIntegration(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]>

  abstract getSumByProvider(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]>

  abstract getSumByResourceType(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]>

  abstract getSumByDepartment(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]>

  abstract getSumByResourceId(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]>

  abstract getSumByZone(orgId: number, dto: SumCostDto): Promise<CostSumModel[]>

  async clearCommonCostWithJobInfo(orgId: number) {
    await this.prisma.costDaily.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costDailyByRegion.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costDailyByDepartment.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costDailyByZone.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costDailyByResourceType.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costMonthly.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costMonthlyByRegion.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costMonthlyByDepartment.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costMonthlyByResourceType.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costMonthlyByZone.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costMonthlyByIntegration.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })

    await this.prisma.costWeekly.deleteMany({
      where: {
        jobInfo: {
          integration: {
            orgId,
          },
          resourceType: {
            name: ResourceTypeEnum.COST_COMMON,
          },
        },
      },
    })
  }

  async prismaSumCurrentMonth(
    orgId: number,
    dto:
      | CostMonthlyAggregateArgs
      | CostDailyAggregateArgs
      | CostWeeklyAggregateArgs
      | CostQuarterlyAggregateArgs,
    model: string,
    groupBy: string[],
    orderBy?: Array<CostOrderByDto>,
    period?: DateRange,
  ): Promise<any> {
    const { where, skip, take } = dto

    const currentMonthInfo = DateUtil.getCurrentMonthInfo()
    const startDate = period ? period.from : currentMonthInfo.startDate
    const endDate = period ? period.to : currentMonthInfo.endDate
    const DEFAULT_COST_ORDER_BY = 'desc'

    const result = await this.prisma[model].groupBy({
      skip,
      take,
      where: {
        ...where,
        date: {
          gte: startDate,
          lt: endDate,
        },
        jobInfo: {
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            ...VALID_INTEGRATION_WHERE,
          },
        },
      },
      orderBy:
        orderBy && orderBy.length > 0
          ? orderBy.map((item) => {
              if (item.amountInUsd)
                return {
                  _sum: {
                    amountInUsd: item.amountInUsd || DEFAULT_COST_ORDER_BY,
                  },
                }
              return item
            })
          : { _sum: { amountInUsd: DEFAULT_COST_ORDER_BY } },
      by: groupBy,
      _sum: {
        amountInUsd: true,
      },
    })

    const firstGroupBy = groupBy[0]
    const startDatePrediction = new Date()
    const predictionCost = await this.prismaForecastCost({
      orgId,
      startDate: startDatePrediction,
      endDate,
      groupBy: firstGroupBy,
    })

    return result.map((item) => {
      return {
        ...item,
        forecastInUsd:
          (predictionCost[item[firstGroupBy]] || 0) + item._sum.amountInUsd,
      }
    })
  }

  async prismaForecastCost(forecastCostInput: ForecastCostInput) {
    // TODO: cache predictionCostMapping
    const { groupBy } = forecastCostInput
    let queryForecastCost
    switch (groupBy) {
      case 'zoneId':
        queryForecastCost = this.prismaCostMonthlyByZone(forecastCostInput)
        break
      case 'regionName':
        queryForecastCost = this.prismaCostMonthlyByRegion(forecastCostInput)
        break
      case 'resourceTypeName':
        queryForecastCost =
          this.prismaCostMonthlyByResourceType(forecastCostInput)
        break
      case 'cloudId':
        queryForecastCost = this.prismaCostMonthlyByCloudId(forecastCostInput)
        break
      default:
        return {}
    }
    const predictionCost = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Array<{ sum: number; key: string }>>(queryForecastCost)
    const predictionCostMapping = {}

    predictionCost.forEach((item) => {
      predictionCostMapping[item.key] = item.sum
    })
    return predictionCostMapping
  }

  async mapCostByRegion(
    orgId: number,
    jobInfoId: number,
    groupByKey: string,
    costData: T[],
  ): Promise<any[]> {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataRegion = await this.prisma.withExtension().resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
      },
      select: {
        cloudId: true,
        region: {
          select: {
            name: true,
          },
        },
      },
    })
    const dataRegionFormatted = dataRegion.reduce(
      (ac, a) => ({ ...ac, [a.cloudId.toLowerCase()]: a.region?.name }),
      {},
    )

    for (const i of costData) {
      const region = dataRegionFormatted[i.cloudId.toLowerCase()]
      if (!region) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...tmp } = i
      const regionKey = `${region}-${i[groupByKey]}`
      if (!(regionKey in results)) {
        results[regionKey] = {
          ...tmp,
          regionName: region,
        }
      } else {
        results[regionKey].amount += i.amount
        results[regionKey].amountInUsd += i.amountInUsd
      }
    }
    return Object.values(results)
  }

  async mapCostByIntegration(
    orgId: number,
    jobInfoId: number,
    groupByKey: string,
    costData: T[],
  ): Promise<any[]> {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataIntegration = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          cloudId: {
            in: ids,
            mode: 'insensitive',
          },
          jobInfo: {
            integration: {
              ...VALID_INTEGRATION_WHERE,
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
        },
        select: {
          cloudId: true,
          jobInfo: {
            select: {
              integration: {
                select: {
                  id: true,
                  name: true,
                  provider: true,
                },
              },
            },
          },
        },
      })
    const dataIntegrationFormatted = dataIntegration.reduce(
      (ac, a) => ({
        ...ac,
        [a.cloudId.toLowerCase()]: {
          id: a.jobInfo?.integration?.id,
          name: a.jobInfo?.integration?.name,
          provider: a.jobInfo?.integration?.provider,
        },
      }),
      {},
    )

    for (const i of costData) {
      const integration = dataIntegrationFormatted[i.cloudId.toLowerCase()]
      if (!integration) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...tmp } = i
      const integrationKey = `${integration.id}-${i[groupByKey]}`
      if (!(integrationKey in results)) {
        results[integrationKey] = {
          ...tmp,
          integrationId: integration.id,
          integrationName: integration.name,
          provider: integration.provider,
        }
      } else {
        results[integrationKey].amount += i.amount
        results[integrationKey].amountInUsd += i.amountInUsd
      }
    }

    return Object.values(results)
  }

  // TODO
  async mapCostByResourceType(
    orgId: number,
    jobInfoId: number,
    groupByKey: string,
    costData: T[],
  ): Promise<any[]> {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataResourceType = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          cloudId: {
            in: ids,
            mode: 'insensitive',
          },
          jobInfo: {
            integration: {
              ...VALID_INTEGRATION_WHERE,
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          },
        },
        select: {
          cloudId: true,
          jobInfo: {
            select: {
              resourceType: {
                select: {
                  name: true,
                  label: true,
                },
              },
            },
          },
        },
      })

    const formattedData = dataResourceType.reduce(
      (previous, current) => ({
        ...previous,
        [current.cloudId.toLowerCase()]: {
          name: current.jobInfo.resourceType?.name,
          label: current.jobInfo.resourceType?.label,
        },
      }),
      {},
    )

    // Map cost data with resource type
    for (const i of costData) {
      const resourceTypeName = formattedData[i.cloudId.toLowerCase()]
      if (!resourceTypeName) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...tmp } = i
      const resourceTypeKey = `${resourceTypeName.name}-${i['date']}`
      if (!(resourceTypeKey in results)) {
        results[resourceTypeKey] = {
          ...tmp,
          resourceTypeName: resourceTypeName.label,
        }
      } else {
        results[resourceTypeKey].amount += i.amount
        results[resourceTypeKey].amountInUsd += i.amountInUsd
      }
    }

    return Object.values(results)
  }

  async mapCostByDept(
    orgId: number,
    jobInfoId: number,
    groupByKey: string,
    costData: T[],
  ): Promise<any[]> {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataDept = await this.prisma.withExtension().resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        tagMapping: {
          some: {
            tag: {
              is: {
                type: {
                  equals: TagType.SERVICE_CATEGORY,
                },
              },
            },
          },
        },
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
      },
      select: {
        cloudId: true,
        tagMapping: {
          select: {
            tag: true,
          },
        },
      },
    })

    const dataDeptByTag = await CloudTagUtils.transformResourceDataByDepartment(
      orgId,
      dataDept,
    )

    const dataDeptFormatted = dataDeptByTag.reduce((ac, a) => {
      return {
        ...ac,
        [`${a.cloudId.toLowerCase()}-${a.departmentName}`]: a.departmentName,
      }
    }, {})

    const deptNames = []
    for (const dataTag of dataDeptByTag) {
      if (deptNames.indexOf(dataTag.departmentName) < 0) {
        deptNames.push(dataTag.departmentName)
      }
    }

    for (const departmentName of deptNames) {
      for (const i of costData) {
        //dataDeptFormatted[item.cloudId]
        if (!dataDeptFormatted[`${i.cloudId}-${departmentName}`]) continue
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { cloudId, ...tmp } = i
        const departmentKey = `${departmentName}-${i[groupByKey]}`
        if (!(departmentKey in results)) {
          results[departmentKey] = {
            ...tmp,
            department: departmentName,
          }
        } else {
          results[departmentKey].amount += i.amount
          results[departmentKey].amountInUsd += i.amountInUsd
        }
      }
    }

    return Object.values(results)
  }

  async mapCostByZone(
    orgId: number,
    jobInfoId: number,
    groupByKey: string,
    costData: T[],
  ): Promise<any[]> {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataZone = await this.prisma.withExtension().resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            ...VALID_INTEGRATION_WHERE,
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
        },
      },
      select: {
        cloudId: true,
        zoneId: true,
      },
    })
    const dataZoneFormatted = dataZone.reduce(
      (result, current) => ({
        ...result,
        [current.cloudId.toLowerCase()]: current.zoneId,
      }),
      {},
    )
    for (const i of costData) {
      const zoneId = dataZoneFormatted[i.cloudId.toLowerCase()]
      if (!zoneId) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...rest } = i
      const key = `${zoneId}-${i['date']}`
      if (!(key in results)) {
        results[key] = {
          ...rest,
          zoneId,
        }
      } else {
        results[key].amount += i.amount
        results[key].amountInUsd += i.amountInUsd
      }
    }
    return Object.values(results)
  }

  private prismaCostMonthlyByZone(
    forecastCostInput: ForecastCostInput,
  ): Prisma.Sql {
    const { orgId, startDate, endDate } = forecastCostInput
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    return Prisma.sql`
SELECT SUM(cpd."amountInUsd") AS sum, rd."zoneId" AS key
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date >= ${startDate}
  AND cpd.date <= ${endDate}
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY rd."zoneId";
    `
  }

  private prismaCostMonthlyByRegion(
    forecastCostInput: ForecastCostInput,
  ): Prisma.Sql {
    const { orgId, startDate, endDate } = forecastCostInput
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    return Prisma.sql`
SELECT SUM(cpd."amountInUsd") AS sum,
       rm.name AS key
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.region_mapping rm on rd."regionId" = rm."regionId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date >= ${startDate}
  AND cpd.date <= ${endDate}
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY rm.name;
    `
  }

  private prismaCostMonthlyByResourceType(
    forecastCostInput: ForecastCostInput,
  ): Prisma.Sql {
    const { orgId, startDate, endDate } = forecastCostInput
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    return Prisma.sql`
    SELECT SUM(cpd."amountInUsd") AS sum, rt.label AS key
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji ON rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.resource_type rt ON ji."resourceTypeId" = rt.id
         LEFT JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date >= ${startDate}
  AND cpd.date <= ${endDate}
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY rt.label;
`
  }

  private prismaCostMonthlyByCloudId(
    forecastCostInput: ForecastCostInput,
  ): Prisma.Sql {
    const { orgId, startDate, endDate } = forecastCostInput
    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    return Prisma.sql`
SELECT SUM(cpd."amountInUsd") AS sum, rd."cloudId" as key
FROM cloud_provider_driver.cost_prediction_daily cpd
         LEFT JOIN cloud_provider_driver.resource_data rd ON rd.id = cpd."resourceDataId"
         LEFT JOIN cloud_provider_driver.job_info ji on rd."jobInfoId" = ji.id
         LEFT JOIN cloud_provider_driver.integration i on ji."integrationId" = i.id
         ${orgQuery.join}
WHERE cpd.date >= ${startDate}
  AND cpd.date <= ${endDate}
  AND rd."isDeleted" = false
  AND ji."isDeleted" = false
  AND ${orgQuery.where}
  AND i."isDeleted" = false
  AND i.provider IS NOT NULL
GROUP BY rd."cloudId";
    `
  }
}
