import { PrismaService } from '@modules/prisma/prisma.service'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Prisma } from '@prisma/client'

import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  SavingsAllocationEntity,
  SavingsAllocationResult,
} from './entities/savings-allocation.entity'
import { SavingsAllocationArg } from './dto/savings-allocation.dto'
import { SavingsAllocationSummaryEntity } from './entities/savings-allocation-summary.entity'
import moment from 'moment'
import { ApplySavingsAllocationArg } from './dto/apply-savings-allocation.dto'
import { ApplySavingsAllocationEntity } from './entities/apply-savings-allocation.entity'
import {
  AllocatedUnit,
  CriteriaType,
} from '@common/enums/savings-allocation.enum'
import { DateRange } from '@common/entities/date-range.entity'

@Injectable()
export class SavingsAllocationService {
  constructor(private readonly prisma: PrismaService) {}
  private logger = new Logger(SavingsAllocationService.name)

  async summary(
    orgId: number,
    dto: SavingsAllocationArg,
  ): Promise<SavingsAllocationSummaryEntity> {
    const { period } = dto
    const totalNetSavingsSp = Prisma.sql`
      SELECT
        COALESCE(SUM(spu."netSavings"), 0) AS "totalNetSavings"
      FROM 
        cloud_provider_driver.savings_plan_utilization_daily AS spu
      LEFT JOIN 
        cloud_provider_driver.savings_plan AS sp
      ON 
        sp.id = spu."savingsPlanId"
      LEFT JOIN 
        cloud_provider_driver.integration AS i
      ON 
        sp."integrationId" = i.id
      WHERE
        sp."isDeleted" = FALSE AND
        i."isDeleted" = FALSE AND
        i."orgId" = ${orgId} AND
        spu."date" >= ${period.from} AND
        spu."date" < ${period.to}
    `

    const totalNetSavingsRi = Prisma.sql`
      SELECT
        COALESCE(SUM(rud."netSavings"), 0) AS "totalNetSavings"
      FROM 
        cloud_provider_driver.reservations_utilization_daily AS rud
      LEFT JOIN 
        cloud_provider_driver.reservation AS r
      ON 
        r.id = rud."reservationId"
      LEFT JOIN 
        cloud_provider_driver.integration AS i
      ON 
        r."integrationId" = i.id
      WHERE
        r."isDeleted" = FALSE AND
        i."isDeleted" = FALSE AND
        i."orgId" = ${orgId} AND
        rud."date" >= ${period.from} AND
        rud."date" < ${period.to}
    `

    const resultTotalNetSavings = await Promise.all([
      this.prisma
        .connectSlaveDB()
        .$queryRaw<Record<'totalNetSavings', number>>(totalNetSavingsSp)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        }),
      this.prisma
        .connectSlaveDB()
        .$queryRaw<Record<'totalNetSavings', number>>(totalNetSavingsRi)
        .catch(() => {
          throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
        }),
    ])

    const monthlyTotalSavings = resultTotalNetSavings.reduce(
      (accumulator, data) => accumulator + data[0].totalNetSavings,
      0,
    )
    return { monthlyTotalSavings }
  }

  async list(
    orgId: number,
    dto: SavingsAllocationArg,
  ): Promise<SavingsAllocationResult> {
    const { period } = dto

    if (moment.utc().isSame(period.to, 'month')) {
      throw new BadRequestException(ErrorMessage.INVALID_SAVINGS_ALLOCATION)
    }

    const perspectiveQuery = Prisma.sql`
      WITH 
        temp_product(
          "perspectiveId",
          "perspectiveName",
          "perspectiveType",
          "onDemandCostProduct",
          "trueCostProduct"
        ) AS (
            SELECT
              p."id" AS "perspectiveId",
              p."name" AS "perspectiveName",
              p."perspectiveType"::text,
              COALESCE(SUM(cdbp."onDemandCostInUsd"),0) AS "onDemandCostProduct",
              COALESCE(SUM(cdbp."actualCostInUsd"),0) AS "trueCostProduct"
            FROM
              platform_iam."Product" AS p
            LEFT JOIN
              cloud_provider_driver.cost_daily_by_product cdbp
            ON
              p."id" = cdbp."productId" 
            WHERE 
              p."isDeleted" = FALSE AND
              p."status" = 'ACTIVE' AND
              p."organizationId" = ${orgId} AND
              cdbp."date" >= ${period.from} AND
              cdbp."date" < ${period.to}
            GROUP BY
              p.id
          )
            SELECT
              "perspectiveId",
              "perspectiveName",
              "perspectiveType",
              COALESCE("onDemandCostProduct",0) AS "onDemandCost",
              COALESCE("trueCostProduct",0) AS "trueCost"
            FROM 
              temp_product
            ORDER BY 
              temp_product."perspectiveName" 
      `
    const savingsAllocationsQuery = Prisma.sql`
      SELECT
        sam.*,
        perspective."perspectiveName",
        perspective."onDemandCost",
        perspective."trueCost"
      FROM
        cloud_provider_driver.savings_allocation_monthly sam
      JOIN
        (${perspectiveQuery}) AS perspective
      ON
        perspective."perspectiveId" = sam."perspectiveId"
      WHERE
        sam."date" >= ${period.from} AND
        sam."date" < ${period.to}
      ORDER BY 
        perspective."perspectiveName"
    `

    const existedSavingsAllocations = await this.prisma
      .connectSlaveDB()
      .$queryRaw<SavingsAllocationEntity[]>(savingsAllocationsQuery)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })
    if (existedSavingsAllocations.length) {
      return {
        nodes: existedSavingsAllocations.map((item) => ({
          ...item,
          onDemandCost: item.onDemandCost || item.trueCost,
        })),
        isApplied: true,
        criteriaType: existedSavingsAllocations[0].criteriaType,
      }
    }

    const savingsAllocationList = await this.prisma
      .connectSlaveDB()
      .$queryRaw<Partial<SavingsAllocationEntity>[]>(perspectiveQuery)
      .catch(() => {
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    return {
      nodes: savingsAllocationList.map((item) => ({
        ...item,
        onDemandCost: item.onDemandCost || item.trueCost,
        allocatedUnit: AllocatedUnit.AMOUNT,
        allocatedValue: 0,
        criteriaType: CriteriaType.DEFAULT,
        date: null,
      })),
      isApplied: false,
      criteriaType: CriteriaType.DEFAULT,
    }
  }

  async apply(
    orgId: number,
    dto: ApplySavingsAllocationArg,
  ): Promise<ApplySavingsAllocationEntity> {
    const { nodes, criteriaType, period } = dto

    // just for temp disable, maybe enable in near future
    // confirm by anh Duc (subPO) , comment code by Tan Thanh

    // -------- logic ----------
    // const today = moment.utc()
    // const endOf15th = today.clone().date(15).endOf('date')
    // if (today.isAfter(endOf15th)) {
    //   throw new BadRequestException(
    //     ErrorMessage.INVALID_APPLY_SAVINGS_ALLOCATION,
    //   )
    // }

    const monthByPeriodTo = moment(period.to).utc()
    const monthByPeriodFrom = moment(period.from).utc()
    const milestoneMonth = moment.utc().subtract(1, 'month').startOf('month')

    const invalidMonthWithMilestoneMonth = !monthByPeriodTo.isSame(
      milestoneMonth,
      'month',
    )

    if (invalidMonthWithMilestoneMonth) {
      throw new BadRequestException(
        `${ErrorMessage.FAILED_TO_APPLY_SAVINGS_ALLOCATION}. Invalid month with milestone month`,
      )
    }

    const invalidPeriod =
      monthByPeriodFrom.format('MMM') !== monthByPeriodTo.format('MMM') ||
      monthByPeriodTo < monthByPeriodFrom

    if (invalidPeriod) {
      throw new BadRequestException(
        `${ErrorMessage.INVALID_PERIOD_FOR_SAVINGS_ALLOCATION}`,
      )
    }
    const dataSavingsAllocation: Prisma.SavingsAllocationMonthlyCreateManyInput[] =
      nodes.map((item) => ({
        perspectiveId: item.perspectiveId,
        perspectiveType: item.perspectiveType,
        allocatedValue: item.allocatedValue,
        allocatedUnit: item.allocatedUnit,
        orgId,
        criteriaType,
        date: item?.date || milestoneMonth.toDate(),
      }))
    const transactionUpsertSavingsAllocation = []
    for (const record of dataSavingsAllocation) {
      transactionUpsertSavingsAllocation.push(
        this.prisma.savingsAllocationMonthly.upsert({
          where: {
            perspectiveId_perspectiveType_date: {
              date: record.date,
              perspectiveId: record.perspectiveId,
              perspectiveType: record.perspectiveType,
            },
          },
          create: record,
          update: {
            allocatedValue: record.allocatedValue,
            allocatedUnit: record.allocatedUnit,
            criteriaType: record.criteriaType,
          },
        }),
      )
    }

    try {
      await this.prisma
        .connectMasterDB()
        .$transaction(transactionUpsertSavingsAllocation)
      return { criteriaType, isSuccessed: true }
    } catch (e) {
      this.logger.error('Failed to apply savings allocation to db')
      this.logger.error(e)
      throw new BadRequestException(
        ErrorMessage.FAILED_TO_APPLY_SAVINGS_ALLOCATION,
      )
    }
  }

  async getSavingAllocationByPerspectiveId(
    orgId: number,
    period: DateRange,
    perspectiveId: number,
  ): Promise<number> {
    let sum = 0

    const formattedPeriod = {
      from: moment.utc(period.from).startOf('month').toDate(),
      to: moment.utc(period.to).endOf('month').toDate(),
    }

    const allocatedSavings =
      await this.prisma.savingsAllocationMonthly.findMany({
        where: {
          orgId,
          date: {
            gte: formattedPeriod.from,
            lt: formattedPeriod.to,
          },
          perspectiveId,
        },
        select: {
          allocatedValue: true,
        },
      })

    for (const savings of allocatedSavings) {
      sum += savings.allocatedValue
    }

    return sum
  }
}
