import { Injectable } from '@nestjs/common'
import { Integration, Prisma } from '@prisma/client'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudCostInterface } from '../../../common/interfaces/cloud-cost.interface'
import { CostMonthlyInterface } from '../../../common/interfaces/cost-daily.interface'
import { DoCostMonthlyService } from './do/do.service'
import DoCostMonthlyTransform from '../../../common/transforms/do/cost-monthly.transform'
import { PrismaService } from '../../prisma/prisma.service'
import { CostMonthlyByRegionCreateManyInput } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-region/cost-monthly-by-region-create-many.input'
import { CostBase } from '../base/cost.base'
import { FindManyCostMonthlyByRegionArgs } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-region/find-many-cost-monthly-by-region.args'
import { CostMonthlyByRegion } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-region/cost-monthly-by-region.model'
import { CostMonthlyByDepartmentCreateManyInput } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-department/cost-monthly-by-department-create-many.input'
import { CostModelsEnum } from '../../../common/enums/cost-models.enum'
import { CostSumModel } from '../base/dto/cost-sum.model'
import { CostOrderByDto } from '../base/dto/cost-orderby.dto'
import { CostMonthlyByResourceTypeCreateManyInput } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-resource-type/cost-monthly-by-resource-type-create-many.input'
import { CostMonthlyByIntegrationCreateManyInput } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-integration/cost-monthly-by-integration-create-many.input'
import { CostMonthlyByZoneCreateManyInput } from '../../../@generated/prisma-nestjs-graphql/cost-monthly-by-zone/cost-monthly-by-zone-create-many.input'
import { CostBillingService } from '../cost-billing/cost-billing.service'
import moment from 'moment'
import { CostByRegion } from './entities/cost-by-region.entity'
import DateUtil from '@utils/date.util'
import IntegrationUtils from '@utils/integration.utils'
import { CostByResourceType } from './entities/cost-by-resource-type.entity'
import { CostByZone } from './entities/cost-by-zone.entity'
import { CostByResource } from './entities/cost-by-resource.entity'
import { SumCostDto } from '../base/dto/sum-cost.dto'

@Injectable()
export class CostMonthlyService
  extends CostBase<CostMonthlyInterface>
  implements CloudCostInterface<CostMonthlyInterface>
{
  constructor(
    readonly prisma: PrismaService,
    private readonly doCostMonthlyService: DoCostMonthlyService,
    private readonly costBillingService: CostBillingService,
  ) {
    super(prisma)
  }

  async fetchAll(
    jobId: number,
    integration: Integration,
  ): Promise<CostMonthlyInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.DO: {
        const doCostMonthly = await this.doCostMonthlyService.fetchAll(
          integration,
        )
        return DoCostMonthlyTransform(jobId, doCostMonthly)
      }
      default:
        return []
    }
  }

  async findByRegion(
    orgId: number,
    dto: FindManyCostMonthlyByRegionArgs,
  ): Promise<CostMonthlyByRegion[]> {
    return await this.prisma.costMonthlyByRegion.findMany({
      ...dto,
      where: {
        ...dto.where,
        jobInfo: {
          integration: {
            orgId,
          },
        },
      },
    })
  }

  sumCostArray(costData: CostMonthlyInterface[], date: Date): number {
    let sum = 0
    const dateString = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
    for (const cost of costData) {
      const costDateString = `${cost.date.getFullYear()}-${cost.date.getMonth()}-${cost.date.getDate()}`
      if (costDateString === dateString) {
        sum += cost.amountInUsd
      }
    }
    return sum
  }

  async syncToDb(
    orgId: number,
    jobInfoId: number,
    costData: CostMonthlyInterface[],
  ) {
    const latestMonthlyCost = await this.prisma.costMonthly.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })
    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await this.prisma.costMonthly.deleteMany({
        where: {
          date: latestDate,
          jobInfoId,
        },
      })
    }

    await this.prisma.costMonthly.createMany({
      data: costData,
      skipDuplicates: true,
    })
  }

  async syncToDbByRegion(
    orgId: number,
    jobInfoId: number,
    costData: CostMonthlyInterface[],
  ) {
    const data: CostMonthlyByRegionCreateManyInput[] =
      await this.mapCostByRegion(orgId, jobInfoId, 'date', costData)

    // TODO: Sort or find max
    const latestMonthlyCost = await this.prisma.costMonthlyByRegion.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })

    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await this.prisma.costMonthlyByRegion.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await this.prisma.costMonthlyByRegion.createMany({
      data,
      skipDuplicates: true,
    })
  }

  async syncToDbByResourceType(
    orgId: number,
    jobInfoId: number,
    costData: CostMonthlyInterface[],
  ) {
    const data: CostMonthlyByResourceTypeCreateManyInput[] =
      await this.mapCostByResourceType(orgId, jobInfoId, 'date', costData)

    const latestMonthlyCost =
      await this.prisma.costMonthlyByResourceType.findFirst({
        where: {
          jobInfoId,
        },
        orderBy: {
          date: 'desc',
        },
      })

    const latestDate = latestMonthlyCost?.date

    if (latestDate) {
      await this.prisma.costMonthlyByResourceType.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await this.prisma.costMonthlyByResourceType.createMany({
      data,
      skipDuplicates: true,
    })
  }
  async syncToDbByDept(
    orgId: number,
    jobInfoId: number,
    costData: CostMonthlyInterface[],
  ) {
    // FIXME: Department field should be ID
    const data: CostMonthlyByDepartmentCreateManyInput[] =
      await this.mapCostByDept(orgId, jobInfoId, 'date', costData)

    const latestMonthlyCost =
      await this.prisma.costMonthlyByDepartment.findFirst({
        where: {
          jobInfoId,
        },
        orderBy: {
          date: 'desc',
        },
      })

    const latestDate = latestMonthlyCost?.date

    if (latestDate) {
      await this.prisma.costMonthlyByDepartment.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }

    await this.prisma.costMonthlyByDepartment.createMany({
      data,
      skipDuplicates: true,
    })
  }

  async syncToDbByIntegration(
    orgId: number,
    jobInfoId: number,
    costData: CostMonthlyInterface[],
  ) {
    const data: CostMonthlyByIntegrationCreateManyInput[] =
      await this.mapCostByIntegration(orgId, jobInfoId, 'date', costData)
    const latestMonthlyCost =
      await this.prisma.costMonthlyByIntegration.findFirst({
        where: {
          jobInfoId,
        },
        orderBy: {
          date: 'desc',
        },
      })

    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await this.prisma.costMonthlyByIntegration.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await this.prisma.costMonthlyByIntegration.createMany({
      data,
      skipDuplicates: true,
    })
  }

  async syncToDbByZone(
    orgId: number,
    jobInfoId: number,
    costData: CostMonthlyInterface[],
  ) {
    const data: CostMonthlyByZoneCreateManyInput[] = await this.mapCostByZone(
      orgId,
      jobInfoId,
      'date',
      costData,
    )
    const latestMonthlyCost = await this.prisma.costMonthlyByZone.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })

    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await this.prisma.costMonthlyByZone.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await this.prisma.costMonthlyByZone.createMany({
      data,
      skipDuplicates: true,
    })
  }

  async getSumByRegion(
    orgId: number,
    sumCostDto: SumCostDto,
  ): Promise<CostSumModel[]> {
    const { period } = sumCostDto
    const from = period.from || moment.utc().startOf('month').toDate()
    const to = period.to || moment.utc().startOf('day').toDate()

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        rm.name AS region,
        SUM(cd."amountInUsd") AS cost
      FROM
        cloud_provider_driver.resource_data rd
        JOIN cloud_provider_driver.region_mapping rm ON rm."regionId" = rd."regionId"
        JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        JOIN cloud_provider_driver.cost_daily cd ON LOWER(cd."cloudId") = LOWER(rd."cloudId")
        JOIN cloud_provider_driver.job_info cdji ON cdji.id = cd."jobInfoId"
        JOIN cloud_provider_driver.integration i ON i.id = cdji."integrationId"
        ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND i."isDeleted" = FALSE
        AND cd."startDate" >= ${from}
        AND cd."startDate" < ${to}
        AND rd."isDeleted" = FALSE
      GROUP BY
        rm.name
      ORDER BY
        cost DESC
    `

    const costByRegion = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostByRegion[]>(query)

    const results = costByRegion.map((item) => ({
      amountInUsd: item.cost,
      key: item.region,
    }))

    return results
  }

  async getSumByIntegration(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]> {
    const { period, orderBy } = dto
    const startDate = period?.from || moment.utc().startOf('month').toDate()
    const endDate = period?.to || moment.utc().startOf('day').toDate()
    const orderByCustom = orderBy?.find((i) => i.amountInUsd)

    return await this.costBillingService.getCostMonthlyByAccount(
      orgId,
      {
        startDate,
        endDate,
      },
      orderByCustom,
    )
  }

  async getSumByProvider(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]> {
    const { period, orderBy } = dto
    const startDate = period?.from || moment.utc().startOf('month').toDate()
    const endDate = period?.to || moment.utc().startOf('day').toDate()
    const orderByCustom = orderBy?.find((i) => i.amountInUsd)

    return await this.costBillingService.getCostMonthlyByProvider(
      orgId,
      {
        startDate,
        endDate,
      },
      orderByCustom,
    )
  }

  async getSumByResourceType(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]> {
    const { period } = dto
    const from = period.from || moment.utc().startOf('month').toDate()
    const to = period.to || moment.utc().startOf('day').toDate()

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        rt.label AS category,
        SUM(cd."amountInUsd") AS cost
      FROM
        cloud_provider_driver.resource_data rd
        JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        JOIN cloud_provider_driver.resource_type rt ON rt.id = ji."resourceTypeId"
        JOIN cloud_provider_driver.cost_daily cd ON LOWER(cd."cloudId") = LOWER(rd."cloudId")
        JOIN cloud_provider_driver.job_info cdji ON cdji.id = cd."jobInfoId"
        JOIN cloud_provider_driver.integration i ON i.id = cdji."integrationId"
        ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND i."isDeleted" = FALSE
        AND cd."startDate" >= ${from}
        AND cd."startDate" < ${to}
        AND rd."isDeleted" = FALSE
      GROUP BY
        rt.label
      ORDER BY
        cost DESC
    `

    const currentMonthInfo = DateUtil.getCurrentMonthInfo()
    let predictionCost = {}
    const groupBy = 'resourceTypeName'

    if (moment.utc(from).isSame(currentMonthInfo.startDate, 'millisecond')) {
      predictionCost = await this.prismaForecastCost({
        orgId,
        startDate: new Date(),
        endDate: currentMonthInfo.endDate,
        groupBy,
      })
    }

    const costByResourceTypes = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostByResourceType[]>(query)

    const formattedCostByResourceTypes: CostSumModel[] =
      costByResourceTypes.map((costByResourceType) => ({
        forecastInUsd: costByResourceType.cost + (predictionCost[groupBy] || 0),
        key: costByResourceType.category,
        amountInUsd: costByResourceType.cost,
      }))

    return formattedCostByResourceTypes
  }

  async getSumByDepartment(
    orgId: number,
    sumCostDto: SumCostDto,
  ): Promise<CostSumModel[]> {
    const { period, orderBy, dto } = sumCostDto
    const res = await this.prismaSumCurrentMonth(
      orgId,
      dto,
      CostModelsEnum.COST_MONTHLY_BY_DEPARTMENT,
      ['department'],
      orderBy,
      period,
    )

    return res.map((item) => ({
      amountInUsd: item._sum.amountInUsd,
      key: item.department,
    }))
  }

  async getSumByResourceId(
    orgId: number,
    dto: SumCostDto,
  ): Promise<CostSumModel[]> {
    const { period } = dto
    const from = period.from || moment.utc().startOf('month').toDate()
    const to = period.to || moment.utc().startOf('day').toDate()

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        rd."cloudId",
        SUM(cd."amountInUsd") AS cost
      FROM
        cloud_provider_driver.resource_data rd
        JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        JOIN cloud_provider_driver.cost_daily cd ON LOWER(cd."cloudId") = LOWER(rd."cloudId")
        JOIN cloud_provider_driver.job_info cdji ON cdji.id = cd."jobInfoId"
        JOIN cloud_provider_driver.integration i ON i.id = cdji."integrationId"
        ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND i."isDeleted" = FALSE
        AND cd."startDate" >= ${from}
        AND cd."startDate" < ${to}
        AND rd."isDeleted" = FALSE
      GROUP BY
        rd.id,
        rd."cloudId"
      ORDER BY
        cost DESC;
    `

    const currentMonthInfo = DateUtil.getCurrentMonthInfo()
    let predictionCost = {}
    const groupBy = 'cloudId'

    if (moment.utc(from).isSame(currentMonthInfo.startDate, 'millisecond')) {
      predictionCost = await this.prismaForecastCost({
        orgId,
        startDate: new Date(),
        endDate: currentMonthInfo.endDate,
        groupBy,
      })
    }

    const costByResources = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostByResource[]>(query)

    const formattedCostByResources: CostSumModel[] = costByResources.map(
      (costByResource) => ({
        forecastInUsd: costByResource.cost + (predictionCost[groupBy] || 0),
        key: costByResource.cloudId,
        amountInUsd: costByResource.cost,
      }),
    )

    return formattedCostByResources
  }

  async getSumByZone(orgId: number, dto: SumCostDto): Promise<CostSumModel[]> {
    const { period } = dto
    const from = period.from || moment.utc().startOf('month').toDate()
    const to = period.to || moment.utc().startOf('day').toDate()

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
      SELECT
        rd."zoneId" AS zone,
        SUM(cd."amountInUsd") AS cost
      FROM
        cloud_provider_driver.resource_data rd
        JOIN cloud_provider_driver.job_info ji ON ji.id = rd."jobInfoId"
        JOIN cloud_provider_driver.cost_daily cd ON LOWER(cd."cloudId") = LOWER(rd."cloudId")
        JOIN cloud_provider_driver.job_info cdji ON cdji.id = cd."jobInfoId"
        JOIN cloud_provider_driver.integration i ON i.id = cdji."integrationId"
        ${orgQuery.join}
      WHERE
        ${orgQuery.where}
        AND i."isDeleted" = FALSE
        AND rd."zoneId" IS NOT NULL
        AND cd."startDate" >= ${from}
        AND cd."startDate" < ${to}
        AND rd."isDeleted" = FALSE
      GROUP BY
        rd."zoneId"
      ORDER BY
        cost DESC;
    `

    const currentMonthInfo = DateUtil.getCurrentMonthInfo()
    let predictionCost = {}
    const groupBy = 'zoneId'

    if (moment.utc(from).isSame(currentMonthInfo.startDate, 'millisecond')) {
      predictionCost = await this.prismaForecastCost({
        orgId,
        startDate: new Date(),
        endDate: currentMonthInfo.endDate,
        groupBy,
      })
    }

    const costByZones = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostByZone[]>(query)

    const formattedCostByZones: CostSumModel[] = costByZones.map(
      (costByResourceType) => ({
        forecastInUsd: costByResourceType.cost + (predictionCost[groupBy] || 0),
        key: costByResourceType.zone,
        amountInUsd: costByResourceType.cost,
      }),
    )

    return formattedCostByZones
  }

  async getTopCostByProvider(
    orgId: number,
    orderBy?: Array<CostOrderByDto>,
  ): Promise<CostSumModel[]> {
    const TOP = 5
    const result = await this.costBillingService.getCostMonthlyByProvider(
      orgId,
      {
        startDate: moment().startOf('month').toDate(),
        endDate: moment().toDate(),
      },
    )

    if (result.length <= TOP) {
      return result
    }

    const topCostInit = result.slice(0, 5)
    topCostInit.push({
      key: 'OTHERS',
      amountInUsd: 0,
    })

    for (let i = TOP; i < result.length; i++) {
      topCostInit[topCostInit.length - 1].amountInUsd += result[i].amountInUsd
    }

    return topCostInit
  }
}
