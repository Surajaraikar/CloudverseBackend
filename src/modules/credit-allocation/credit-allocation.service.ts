import { CloudCostService } from '@modules/cloud-cost/cloud-cost.service'
import { Injectable, Logger } from '@nestjs/common'
import { CreditAllocationDetailArg } from './dto/credit-allocation-detail.dto'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CreditDiscountConfigDto } from './dto/credit-discount-config.input'
import { MutationMessageOutput } from '../../common/dtos/mutation-message.output'
import { PrismaService } from '../prisma/prisma.service'
import PlatformIAMUtils from '../../utils/platform-iam.utils'
import moment from 'moment'
import { CreditAllocationSummaryCardArg } from './dto/credit-allocation-summary-card.dto'
import { CreditAllocationSummaryCardEntity } from './entities/credit-allocation-summary-card.entity'
import { PaginatedCreditAllocation } from './entities/paginated-credit-allocation.entity'
import { Prisma } from '@prisma/client'
import { ModelNameEnum } from '@common/enums/model-name.enum'
import { HelperService } from '@modules/helper/helper.service'
import {
  CreditAllocationArg,
  CreditAllocationOrderBy,
} from './dto/credit-allocation.dto'
import {
  CreditAllocationDetailEntity,
  PerspectiveConfig,
} from './entities/credit-allocation-detail.entity'
import AwsS3Utils from '@modules/report/utils/aws-s3.utils'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { DateRange } from '@common/entities/date-range.entity'
import { CreditAllocationFilter } from './types/credit-allocation.type'
import { CreditAllocationUnit } from './enums/credit-allocation-unit.enum'
import { CreditAllocationTypeEnum } from './enums/credit-allocation-type.enum'
import { PerspectiveDiscountConfigInput } from './dto/perspective-discount-config.input'
import { PerspectiveDiscountConfigUnit } from '../../common/enums/perspective-discount-config-unit.enum'
import { PerspectiveDiscountConfigType } from '../../common/enums/perspective-discount-config-type.enum'
import { CreditDiscountConfigType } from '../../common/enums/credit-discount-config-type.enum'

@Injectable()
export class CreditAllocationService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly helperService: HelperService,
  ) {}
  private readonly logger = new Logger(this.constructor.name)

  async applyCreditAllocationConfig(
    orgId: number,
    dto: CreditDiscountConfigDto,
  ): Promise<MutationMessageOutput> {
    const { creditId, perspectiveDiscountConfigs, date, configType } = dto
    const credit = await this.prismaService.creditDiscount.findFirst({
      where: {
        id: creditId,
        orgId: orgId,
      },
    })
    // Check if credit exists
    if (!credit) {
      throw new Error('Credit not found')
    }

    // Check if perspectives exists
    // If user is trying to add a perspective that is not active, throw an error
    // Note: The perspective is considered active if it is active in the current month
    if (
      !(await this.validatePerspectiveIds(
        orgId,
        perspectiveDiscountConfigs.map((p) => p.perspectiveId),
      ))
    ) {
      throw new Error('Perspective not found')
    }

    // Get the config of the inputed date
    const firstDayOfInputMonth = moment(date).utc().startOf('month').toDate()

    // First, if user chage the config type, we need to delete all the config of the inputed date
    if (configType !== credit.configType) {
      try {
        await this.prismaService.creditDiscountConfig.deleteMany({
          where: {
            creditDiscountId: creditId,
            date: firstDayOfInputMonth,
            type: {
              not: configType,
            },
          },
        })
      } catch (e) {
        this.logger.error(
          `Error deleting credit discount config, orgId: ${orgId}`,
          e,
        )
        throw e
      }
    }

    const configsInDB = await this.prismaService.creditDiscountConfig.findMany({
      where: {
        creditDiscountId: creditId,
        date: firstDayOfInputMonth,
      },
    })

    if (configType === CreditDiscountConfigType.COST_SHARE) {
      const perspectives = await this.calculateCostShareCreditAllocation(
        orgId,
        {
          from: firstDayOfInputMonth,
          to: moment(firstDayOfInputMonth).utc().endOf('month').toDate(),
        },
        creditId,
      )
      perspectiveDiscountConfigs.push(...perspectives)
    } else {
      // Loop through the inputed perspectiveDiscountConfigs then calculate the amountInUsd
      perspectiveDiscountConfigs.forEach((p) => {
        if (p.unit === PerspectiveDiscountConfigUnit.PERCENT) {
          p.amountInUsd = (p.amount * credit.amountInUsd) / 100
        } else if (p.unit === PerspectiveDiscountConfigUnit.AMOUNT) {
          p.amountInUsd = p.amount
        }
      })
    }

    // Proceed to add/update/delete perspectiveDiscountConfigs
    // There are 4 cases witch each perspectiveDiscountConfigs item can be in:
    // 1. There is no config in DB for the inputed perspective --> Create new config
    // 2. There is a config in DB and user want to change the value  --> Update config amount
    // 3. There is a config in DB and user want to delete the config (untick the checkbox in UI) --> Delete config
    // 4. There is a config in DB, but the perspective belong to it was deleted --> TODO: Do nothing for now,
    //    since perspective won't be deleted in DRL case. We gruantee that the the deleted perspective won't be showed
    //    in the UI, if there are any deleted perspective are sent to the BE by mistake, they won't pass the validation above.

    // Loop through the inputed perpsective to distinguish the above cases
    const newPerspectiveDiscountConfigs = []
    const updatePerspectiveDiscountConfigs = []
    const deletePerspectiveDiscountConfigs = []
    for (const p of perspectiveDiscountConfigs) {
      const config = configsInDB.find(
        (c) => c.perspectiveId === p.perspectiveId,
      )
      if (p.unit === PerspectiveDiscountConfigUnit.AMOUNT) {
        p.amountInUsd = p.amount
      }
      if (!config) {
        // DB: don't have, Input: have --> Case 1
        newPerspectiveDiscountConfigs.push({
          orgId: orgId,
          creditDiscountId: creditId,
          perspectiveId: p.perspectiveId,
          amount: p.amount,
          amountInUsd: p.amountInUsd,
          type: p.type ? p.type : null, // If type is not provided, set it to null
          unit: p.unit,
          date: firstDayOfInputMonth,
        })
      } else if (p.isDeleted) {
        // DB: have, Input: have, isDeleted: true --> Case 3
        deletePerspectiveDiscountConfigs.push(config.id)
      } else {
        // DB: have, Input: have, isDeleted: false --> Case 2
        updatePerspectiveDiscountConfigs.push({
          id: config.id,
          amount: p.amount,
          amountInUsd: p.amountInUsd,
          type: p.type ? p.type : null, // If type is not provided, set it to null
          unit: p.unit,
        })
      }
    }

    try {
      // Create perspective discount configs (Case 1)
      const createConfig = this.prismaService.creditDiscountConfig.createMany({
        data: newPerspectiveDiscountConfigs,
        skipDuplicates: true,
      })

      // Update perspective discount configs (Case 2)
      const updateConfig = updatePerspectiveDiscountConfigs.map((p) =>
        this.prismaService.creditDiscountConfig.update({
          where: {
            id: p.id,
          },
          data: {
            amount: p.amount,
            amountInUsd: p.amountInUsd,
            type: p.type ? p.type : null, // If type is not provided, set it to null
            unit: p.unit,
          },
        }),
      )

      // Delete perspective discount configs (Case 3)
      const deleteConfig = this.prismaService.creditDiscountConfig.deleteMany({
        where: {
          id: {
            in: deletePerspectiveDiscountConfigs,
          },
        },
      })

      // Update credit discount config type
      const updateCredit = this.prismaService.creditDiscount.update({
        where: {
          id: creditId,
        },
        data: {
          configType: configType,
        },
      })

      await this.prismaService.$transaction([
        createConfig,
        ...updateConfig,
        deleteConfig,
        updateCredit,
      ])
    } catch (e) {
      this.logger.error(
        `Error updating credit discount config, orgId: ${orgId}`,
        e,
      )
      throw e
    }
    return {
      message: 'Success',
    }
  }

  async validatePerspectiveIds(
    orgId: number,
    perspectiveIds: number[],
  ): Promise<boolean> {
    try {
      const activePerspectiveIds = await PlatformIAMUtils.getActiveProductIds(
        orgId,
      )
      return perspectiveIds.every((id) => activePerspectiveIds.includes(id))
    } catch (e) {
      this.logger.error('Error validating perspective ids', e)
      return false
    }
  }

  async moveCreditAllocationConfig(
    fromMonth: Date,
    toMonth: Date,
    isReset: boolean,
    orgId?: number,
    creditId?: number,
  ) {
    const fromFirstDay = moment.utc(fromMonth).startOf('month').toDate()
    const toFirstDay = moment.utc(toMonth).startOf('month').toDate()

    // Get all credit discount configs in the fromMonth
    const creditDiscountConfigs =
      await this.prismaService.creditDiscountConfig.findMany({
        where: {
          date: fromFirstDay,
          orgId: orgId
            ? {
                equals: orgId,
              }
            : undefined,
          creditDiscountId: creditId
            ? {
                equals: creditId,
              }
            : undefined,
        },
      })
    this.logger.log(
      `Number of credit configs to move: ${creditDiscountConfigs.length}`,
    )
    // Create new credit discount configs in the toMonth
    const newCreditDiscountConfigs = creditDiscountConfigs.map((c) => {
      const { type } = c
      if (isReset) {
        if (type === CreditAllocationTypeEnum.BY_VALUE) {
          return {
            ...c,
            amount: 0, // Reset the amount to 0
            date: toFirstDay,
          }
        }
      }
      return {
        ...c,
        date: toFirstDay,
      }
    })

    try {
      await this.prismaService.creditDiscountConfig.createMany({
        data: newCreditDiscountConfigs,
        skipDuplicates: true, // Skip if the config already exists, TODO: Check if this is the correct behavior
      })
    } catch (e) {
      this.logger.error(
        `Error moving credit discount config, orgId: ${orgId}`,
        e,
      )
      throw e
    }
  }

  async getPerspectiveSubQueries(
    orgId: number,
    period: DateRange,
    options?: { perspectiveIds?: number[]; providerIds?: CloudProvider[] },
  ): Promise<Prisma.Sql> {
    const { perspectiveIds, providerIds } = options || {}
    const productCostQuery = CloudCostService.getProductCostQuery(
      orgId,
      period,
      perspectiveIds,
    )

    let filteredProducts = Prisma.sql`SELECT * FROM platform_iam."Product"`

    if (providerIds?.length) {
      const providerIdsCondition = providerIds?.length
        ? Prisma.sql`(${Prisma.join(
            providerIds.map(
              (id) =>
                Prisma.sql`pfr."values" @> ${Prisma.raw(`'["${id}"]'::jsonb`)}`,
            ),
            ' OR ',
          )})`
        : Prisma.sql`FALSE`

      filteredProducts = Prisma.sql`
        SELECT
          pr.*
        FROM
          platform_iam."Product" pr
          JOIN platform_iam."ProductFilterScope" pfs ON pr.id = pfs."productId"
          JOIN platform_iam."ProductFilterRule" pfr ON pfs.id = pfr."productFilterScopeId"
        WHERE
          pfr."type" = 'PROVIDER'
          AND pfr."operator"::text = 'IS'
          AND ${providerIdsCondition}
      `
    }

    const perspectiveFilter = perspectiveIds?.length
      ? Prisma.sql`AND p.id IN (${Prisma.join(perspectiveIds, ',')})`
      : Prisma.empty

    const perspectiveSubQueries = Prisma.sql`
      product_cost AS (${productCostQuery}),
      product AS (
        SELECT
          p.id,
          p.name,
          p."categoryId" AS "categoryId",
          p.logo,
          COALESCE(cp.ondemand_sum, 0) AS "onDemandCostInUsd",
          COALESCE(cp.sum, 0) AS "actualCostInUsd"
        FROM
          (${filteredProducts}) p
          LEFT JOIN platform_iam."PerspectiveCategory" pc ON pc.id = p."categoryId"
          LEFT JOIN product_cost cp ON cp."productId" = p.id
        WHERE
          p."isDeleted" = FALSE
          ${perspectiveFilter}
          AND p."organizationId" = ${orgId}
      )
    `
    return perspectiveSubQueries
  }

  async getTotalPerspectiveCost(
    orgId: number,
    period: DateRange,
    options?: { perspectiveIds?: number[]; providerIds?: CloudProvider[] },
  ): Promise<number> {
    const subQueries = await this.getPerspectiveSubQueries(
      orgId,
      period,
      options,
    )

    const totalCostQuery = Prisma.sql`
      WITH
        ${subQueries}
      SELECT
        sum(p."onDemandCostInUsd")
      FROM
        product p
      LEFT JOIN cloud_provider_driver.credit_discount_config cdc ON cdc."perspectiveId" = p.id
        AND cdc."date" >= ${period.from}
        AND cdc."date" < ${period.to}
      WHERE cdc IS NULL OR cdc.type = ${CreditAllocationTypeEnum.COST_SHARE};
    `

    const totalCosts = await this.prismaService
      .connectSlaveDB()
      .$queryRaw<{ sum: number }[]>(totalCostQuery)

    const totalPerspectiveCost = totalCosts[0]?.sum || 0

    return totalPerspectiveCost
  }

  async getCreditAllocationQuery(
    orgId: number,
    period: DateRange,
    filter: CreditAllocationFilter,
  ): Promise<Prisma.Sql> {
    const { perspectiveCategoryIds, perspectiveIds, ids, providerIds } = filter

    const perspectiveSubQueries = await this.getPerspectiveSubQueries(
      orgId,
      period,
      { perspectiveIds, providerIds },
    )

    const perspectiveCategoryFilter = perspectiveCategoryIds?.length
      ? Prisma.sql`AND (p."categoryId" IS NULL OR p."categoryId" IN (${Prisma.join(
          perspectiveCategoryIds,
          ',',
        )}))`
      : Prisma.empty

    const perspectiveConfigsWithoutPaginationQuery = Prisma.sql`
      WITH
        ${perspectiveSubQueries}
      SELECT
        p.*,
        cdc.id AS "allocatedId",
        COALESCE(cdc.amount, 0) AS "allocatedAmount",
        COALESCE(cdc.unit, ${CreditAllocationUnit.PERCENT}) AS "allocatedUnit",
        cdc."type" as "allocatedType"
      FROM
        product p
        LEFT JOIN cloud_provider_driver.credit_discount_config cdc
          ON cdc."perspectiveId" = p.id
            AND cdc."creditDiscountId" IN (${Prisma.join(ids, ',')})
      WHERE
        TRUE
        AND (
          cdc IS NULL
          OR (
            cdc."date" >= ${period.from}
            AND cdc."date" < ${period.to}
            AND cdc."orgId" = ${orgId}
          )
        )
        ${perspectiveCategoryFilter}
    `

    return perspectiveConfigsWithoutPaginationQuery
  }

  async getCreditAllocationByPerspectiveId(
    orgId: number,
    period: DateRange,
    perspectiveId: number,
  ): Promise<number> {
    let sum = 0

    const formattedPeriod = {
      from: moment.utc(period.from).startOf('month').toDate(),
      to: moment.utc(period.to).endOf('month').toDate(),
    }

    // calculate direct allocated credits
    const allocatedCredits = await this.prismaService.creditDiscount.findMany({
      include: { CreditDiscountConfig: true },
      where: {
        orgId,
        CreditDiscountConfig: {
          some: {
            perspectiveId,
            date: {
              gte: formattedPeriod.from,
              lt: formattedPeriod.to,
            },
          },
        },
      },
    })

    for (const credit of allocatedCredits) {
      const { amountInUsd, CreditDiscountConfig } = credit

      for (const config of CreditDiscountConfig) {
        if (config.perspectiveId !== perspectiveId) {
          continue
        }

        sum += config.amountInUsd
      }
    }

    return sum
  }

  async calculateCostShareCreditAllocation(
    orgId: number,
    period: DateRange,
    creditId: number,
  ): Promise<PerspectiveDiscountConfigInput[]> {
    const creditDetails = await this.getCreditAllocationDetail(orgId, {
      period,
      id: creditId,
    })
    const { perspectiveConfigs, amountInUsd } = creditDetails
    const perpsectives = perspectiveConfigs?.nodes || []
    let totalPerspectiveCost = 0
    for (const perspective of perpsectives) {
      totalPerspectiveCost += perspective.onDemandCostInUsd
    }

    return perpsectives.map((p) => {
      const allocatedAmount = p.onDemandCostInUsd / totalPerspectiveCost
      return {
        perspectiveId: p.id,
        amount: allocatedAmount * 100,
        amountInUsd: allocatedAmount * amountInUsd,
        unit: PerspectiveDiscountConfigUnit.PERCENT,
      }
    })
  }

  async getCreditAllocationDetail(
    orgId: number,
    arg: CreditAllocationDetailArg,
  ): Promise<CreditAllocationDetailEntity> {
    const { period, perspectiveCategoryIds, id, skip, take, providerIds } = arg

    const totalPerspectiveCost = await this.getTotalPerspectiveCost(
      orgId,
      period,
    )

    const creditAllocationPromise = this.prismaService.creditDiscount.findFirst(
      {
        where: {
          id,
          orgId,
          date: {
            gte: period.from,
            lt: period.to,
          },
        },
      },
    )

    const existingCreditAllocationConfigsPromise =
      this.prismaService.creditDiscountConfig.findMany({
        where: {
          creditDiscountId: id,
          date: {
            gte: period.from,
            lt: period.to,
          },
        },
      })

    const [creditAllocation, existingCreditAllocationConfigs] =
      await Promise.all([
        creditAllocationPromise,
        existingCreditAllocationConfigsPromise,
      ])

    if (!creditAllocation) {
      throw new Error('Credit allocation not found')
    }

    let remainingCreditAllocation = creditAllocation.amountInUsd

    for (const creditAllocationConfig of existingCreditAllocationConfigs) {
      if (creditAllocationConfig.unit === CreditAllocationUnit.AMOUNT) {
        remainingCreditAllocation -= creditAllocationConfig.amount
      }

      remainingCreditAllocation -=
        (creditAllocationConfig.amount * creditAllocation.amountInUsd) / 100
    }

    const perspectiveConfigsWithoutPaginationQuery =
      await this.getCreditAllocationQuery(orgId, period, {
        perspectiveCategoryIds,
        ids: [id],
        providerIds,
      })

    // disable pagination
    const perspectiveConfigsQuery = Prisma.sql`
      ${perspectiveConfigsWithoutPaginationQuery}
      ORDER BY
        "allocatedId" ASC,
        p.name ASC
    `

    const perspectiveConfigs = await this.prismaService
      .connectSlaveDB()
      .$queryRaw<PerspectiveConfig[]>(perspectiveConfigsQuery)

    for (const perspective of perspectiveConfigs) {
      const { logo } = perspective

      if (logo) {
        try {
          perspective.logo = await AwsS3Utils.getFile(logo)
        } catch (e) {
          this.logger.error(
            `Error: Error getting perspective ${perspective.id}'s logo, cause: `,
            e,
          )
        }
      }

      // calculate share on demand cost for exsiting config with amount unit
      if (perspective.allocatedId) {
        if (perspective.allocatedUnit === CreditAllocationUnit.AMOUNT) {
          perspective.shareOnDemandCost =
            (perspective.allocatedAmount / creditAllocation.amountInUsd) * 100

          continue
        }

        perspective.shareOnDemandCost = perspective.allocatedAmount
        continue
      }

      if (remainingCreditAllocation <= 0) {
        perspective.shareOnDemandCost = 0
        perspective.allocatedAmount = 0
        continue
      }

      // calculate share on demand cost for new config
      if (totalPerspectiveCost === 0) {
        perspective.shareOnDemandCost = 0
        perspective.allocatedAmount = 0
        continue
      }

      const allocatedAmount =
        (perspective.onDemandCostInUsd / totalPerspectiveCost) *
        remainingCreditAllocation

      perspective.shareOnDemandCost =
        (allocatedAmount / creditAllocation.amountInUsd) * 100

      perspective.allocatedAmount = perspective.shareOnDemandCost
    }

    const paginatedPerspectiveConfigs =
      await PaginationUtils.buildRawPaginated<PerspectiveConfig>(
        this.prismaService,
        perspectiveConfigs,
        perspectiveConfigsWithoutPaginationQuery,
        skip,
        take,
      )

    const result: CreditAllocationDetailEntity = {
      perspectiveOndemandCost: totalPerspectiveCost,
      creditId: creditAllocation.id,
      creditName: creditAllocation.name,
      amountInUsd: creditAllocation.amountInUsd,
      provider: creditAllocation.provider as CloudProvider,
      perspectiveConfigs: paginatedPerspectiveConfigs,
    }

    return result
  }

  async getCreditAllocationSummaryCard(
    orgId: number,
    arg: CreditAllocationSummaryCardArg,
  ): Promise<CreditAllocationSummaryCardEntity> {
    const { date, type, provider } = arg
    const startMonth = moment.utc(date).startOf('month').toDate()
    const where: Prisma.CreditDiscountWhereInput = {
      orgId,
      date: startMonth,
      provider: provider?.length
        ? {
            in: provider,
          }
        : undefined,
      type: type?.length
        ? {
            in: type,
          }
        : undefined,
    }
    const creditDiscount = await this.prismaService.creditDiscount.groupBy({
      by: ['orgId'],
      where,
      _sum: {
        amountInUsd: true,
      },
    })

    return {
      total: creditDiscount[0]?._sum?.amountInUsd || 0,
    }
  }

  async creditAllocationList(
    orgId: number,
    arg: CreditAllocationArg,
  ): Promise<PaginatedCreditAllocation> {
    const {
      date,
      search,
      provider,
      type,
      configType,
      skip,
      take,
      orderBy = [],
    } = arg
    const startMonth = moment.utc(date).startOf('month').toDate()
    const orderByBuild = this.buildOrderByCreditAllocation(orderBy)
    const where: Prisma.CreditDiscountWhereInput = {
      orgId,
      date: startMonth,
      provider: provider?.length
        ? {
            in: provider as CloudProvider[],
          }
        : undefined,
      type: type?.length
        ? {
            in: type,
          }
        : undefined,
      configType: configType?.length
        ? {
            in: configType,
          }
        : undefined,
      name: search
        ? {
            contains: search,
            mode: 'insensitive',
          }
        : undefined,
    }

    const creditDiscount = await this.prismaService.creditDiscount.findMany({
      where,
      skip: skip || 0,
      take: take || 10,
      orderBy: orderByBuild,
    })

    const result = creditDiscount.map((item) => {
      return {
        id: item.id,
        name: item.name,
        provider: item.provider,
        type: item.type,
        configType: item.configType,
        date: item.date,
        amountInUsd: item.amountInUsd,
      }
    })

    return this.helperService.paginated<PaginatedCreditAllocation>(
      ModelNameEnum.creditDiscount,
      where,
      result,
      skip || 0,
      take || 10,
    )
  }

  buildOrderByCreditAllocation(
    orderBy: CreditAllocationOrderBy[],
  ):
    | Prisma.CreditDiscountOrderByWithRelationInput
    | Array<Prisma.CreditDiscountOrderByWithRelationInput> {
    if (orderBy?.length) {
      return orderBy.map((item) => {
        return {
          [item.field]: item.direction,
        }
      })
    }

    return {
      amountInUsd: 'desc',
    }
  }
}
