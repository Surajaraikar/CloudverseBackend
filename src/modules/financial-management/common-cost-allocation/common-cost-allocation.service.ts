import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  CostAllocationUnit,
  CostAllocationType,
  CreateCommonCostAllocationInput,
} from './dto/create-common-cost-allocation.input'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { CreateCommonCostAllocationOutput } from '@modules/financial-management/common-cost-allocation/dto/create-common-cost-allocation.output'
import { PerspectiveType, Prisma } from '@prisma/client'
import {
  CommonCostAllocationEntity,
  CommonCostAllocationListEntity,
} from './entities/common-cost-allocation-list.entity'
import { DateRange } from '@common/entities/date-range.entity'
import { GetCommonCostAllocationInput } from '@modules/financial-management/common-cost-allocation/dto/get-common-cost-allocation.input'
import { ApplyCommonCostAllocationInput } from '@modules/financial-management/common-cost-allocation/dto/apply-common-cost-allocation.input'
import { PerspectiveDiscountConfigType } from '@common/enums/perspective-discount-config-type.enum'
import { PerspectiveCostAllocation } from '../../../common/interfaces/allocation.interface'
import moment from 'moment'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import { RedisCacheUtils } from '@utils'
import { CACHE_KEY_COMMON_COST_ALLOCATION_DETAIL } from '@common/constants/redis-cache-key.constants'
import { DURATION } from '@common/constants/time.constant'

@Injectable()
export class CommonCostAllocationService {
  private logger = new Logger(CommonCostAllocationService.name)

  constructor(
    private readonly prismaService: PrismaService,
    private readonly redisCacheService: RedisCacheService,
  ) {}

  async list(
    user: CurrentUserInterface,
    period: DateRange,
  ): Promise<CommonCostAllocationListEntity> {
    // auto create the cost allocation for common service if not exist with cost share mode
    await this.autoCreateCommonCostAllocation(user, period.from)
      .then((response) => {
        this.logger.log(
          `Auto create common cost allocation for ${response} common services`,
        )
      })
      .catch((e) => {
        this.logger.error(e)
      })

    const query = Prisma.sql`
    SELECT
      cs.id  AS "commonServiceId",
      cs."name" ,
      COALESCE (cdbcs."cost",
      0) AS "cost",
      COALESCE(cca."type",
      'COST_SHARE') AS "type",
      cca."isApplied"
    FROM
      platform_iam."CommonService" cs
    LEFT JOIN (
      SELECT
        sum(cdbcs."actualCostInUsd") AS "cost",
        cdbcs."commonServiceId"
      FROM
        cloud_provider_driver.cost_daily_by_common_service cdbcs
      WHERE
        cdbcs."orgId" = ${user.orgId}
        AND DATE_TRUNC('MONTH',
        cdbcs."date") = DATE_TRUNC('MONTH', ${period.from})
      GROUP BY
        cdbcs."commonServiceId") cdbcs
      ON
      cs.id = cdbcs."commonServiceId"
    LEFT JOIN cloud_provider_driver.common_cost_allocation cca
    ON cca."commonServiceId" = cs.id
    WHERE
      cs."isDeleted" = FALSE
      AND cs."organizationId" = ${user.orgId}
      AND cca."date" = DATE_TRUNC('MONTH', ${period.from})
    `

    const result = await this.prismaService
      .connectSlaveDB()
      .$queryRaw<CommonCostAllocationEntity[]>(query)

    return {
      commonServiceAllocationList: result,
    }
  }

  async create(
    currentUser: CurrentUserInterface,
    createCommonCostAllocationInput: CreateCommonCostAllocationInput,
  ): Promise<CreateCommonCostAllocationOutput> {
    this.logger.log(
      `createCommonCostAllocationInput: ${JSON.stringify(
        createCommonCostAllocationInput,
      )}`,
    )

    const { commonServiceId, type, date } = createCommonCostAllocationInput

    // TODO: validate input
    const commonService = await this.getCommonServiceCost(commonServiceId, date)

    // Get perspective  by orgId
    const perspectives = await this.getPerspectivesCostFromDateRange(
      currentUser.orgId,
      date,
    )

    // Sum all Perspectives cost
    const totalCost = perspectives.reduce(
      (acc, perspective) => acc + perspective.monthlyCost,
      0,
    )

    // Calculate the share of total cost for each perspective
    const costShares = perspectives.map((perspective) => ({
      perspectiveId: perspective.id,
      costSharePercent: (perspective.monthlyCost / totalCost) * 100,
      amountInUsd: (perspective.monthlyCost / totalCost) * commonService,
    }))

    // Get common service cost
    const commonCostAllocation =
      await this.prismaService.commonCostAllocation.findUnique({
        where: {
          commonServiceId_date: {
            commonServiceId,
            date,
          },
        },
      })

    let commonCostAllocationId = commonCostAllocation?.id

    switch (type) {
      case CostAllocationType.COST_SHARE: {
        // 1. sum all Perspectives cost.
        // 2. calculate the share of total cost for each perspective
        //    2.1
        // 3. create cost allocation for each perspective

        /*
      Example: we have 3 perspectives
      Total cost of three perspective: $100
      Perspective 1: $10
      Perspective 2: $20
      Perspective 3: $70

      => Perspective 1: $10 / $100 * 100 = 10%
      => Perspective 2: $20 / $100 * 100 = 20%
      => Perspective 3: $70 / $100 * 100 = 70%

      The common cost allocation: 50$
      => Perspective 1: 10% * 50 = $5
      => Perspective 2: 20% * 50 = $10
      => Perspective 3: 70% * 50 = $35
       */

        if (!commonCostAllocation) {
          const commonCostAllocation =
            await this.prismaService.commonCostAllocation.create({
              data: {
                commonServiceId,
                date,
                type: CostAllocationType.COST_SHARE,
                perspective: {
                  createMany: {
                    data: costShares.map((costShare) => ({
                      perspectiveId: costShare.perspectiveId,
                      value: costShare.costSharePercent,
                      unit: 'PERCENT',
                      amountInUsd: costShare.amountInUsd,
                      createdBy: currentUser.id,
                    })),
                  },
                },
                isApplied: true,
                lastAppliedDate: new Date(),
                createdBy: currentUser.id,
              },
            })
          commonCostAllocationId = commonCostAllocation.id
        } else {
          //   Already have cost allocation for this date
          //   update the relation
          await this.prismaService.commonCostAllocation.update({
            where: {
              commonServiceId_date: {
                commonServiceId,
                date,
              },
            },
            data: {
              type: CostAllocationType.COST_SHARE,
              updatedBy: currentUser.id,
              isApplied: true,
              lastAppliedDate: new Date(),
            },
          })

          for (const costShare of costShares) {
            await this.prismaService.perspectiveToCommonCostAllocation.upsert({
              where: {
                commonCostAllocationId_perspectiveId: {
                  commonCostAllocationId: commonCostAllocation.id,
                  perspectiveId: costShare.perspectiveId,
                },
              },
              create: {
                commonCostAllocationId: commonCostAllocation.id,
                perspectiveId: costShare.perspectiveId,
                value: costShare.costSharePercent,
                unit: 'PERCENT',
                amountInUsd: costShare.amountInUsd,
                createdBy: currentUser.id,
              },
              update: {
                value: costShare.costSharePercent,
                unit: 'PERCENT',
                amountInUsd: costShare.amountInUsd,
                updatedBy: currentUser.id,
              },
            })
          }
        }

        return {
          commonCostAllocationId,
        }
      }

      case CostAllocationType.CUSTOM: {
        const { perspectiveDetailInput } = createCommonCostAllocationInput
        const commonCostAllocation =
          await this.createOrUpdateCustomCostAllocation(
            commonServiceId,
            date,
            type,
            currentUser,
          )

        // remove all perspective cost allocation
        // create new perspective cost allocation
        await this.prismaService.perspectiveToCommonCostAllocation.deleteMany({
          where: {
            commonCostAllocationId: commonCostAllocation.id,
          },
        })

        const input = perspectiveDetailInput.map((perspective) => ({
          commonCostAllocationId: commonCostAllocation.id,
          perspectiveId: perspective.id,
          value: perspective.value,
          unit: perspective.unit,
          type: perspective.type,
          amountInUsd: (perspective.value / 100) * commonService,
          createdBy: currentUser.id,
        })) as Prisma.PerspectiveToCommonCostAllocationCreateManyInput[]

        await this.prismaService.perspectiveToCommonCostAllocation.createMany({
          data: input,
        })

        return {
          commonCostAllocationId: commonCostAllocation.id,
        }
      }
    }
  }

  async getCommonCostAllocationDetail(
    user: CurrentUserInterface,
    getCommonCostAllocationInput: GetCommonCostAllocationInput,
  ) {
    const {
      commonServiceId,
      date,
      providerIds = [],
    } = getCommonCostAllocationInput
    const { orgId } = user

    // Get data from cache first
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_COMMON_COST_ALLOCATION_DETAIL,
      commonServiceId,
      orgId,
      new Date(date).getTime(),
      ...providerIds,
    )

    const cacheValue = await this.redisCacheService.get(cacheKey)

    if (cacheValue) {
      return cacheValue
    }

    const filteredProductQuery = providerIds.length
      ? this.generateFilteredProductSQL(providerIds)
      : Prisma.sql`
        SELECT * FROM platform_iam."Product"
      `

    const [commonCostAllocation, perspectives, costTenantResult] =
      await Promise.all([
        this.prismaService.commonCostAllocation.findUnique({
          where: { commonServiceId_date: { commonServiceId, date } },
        }),
        this.getPerspectiveCostDetails(
          filteredProductQuery,
          commonServiceId,
          date,
          orgId,
        ),
        this.getCostTenant(orgId, date),
      ])

    const result = {
      commonCostAllocation,
      perspectives,
      costTenant: costTenantResult[0].costTenant,
    }

    try {
      await this.redisCacheService.set(cacheKey, result, {
        ttl: DURATION._5_MIN_S,
      })
    } catch (error) {
      this.logger.warn('Cache data encrypt failed! ', error)
    }

    return result
  }

  private generateFilteredProductSQL(providerIds: string[]) {
    const providerIdsCondition = providerIds?.length
      ? Prisma.sql`(${Prisma.join(
          providerIds.map(
            (id) =>
              Prisma.sql`pfr."values" @> ${Prisma.raw(`'["${id}"]'::jsonb`)}`,
          ),
          ' OR ',
        )})`
      : Prisma.sql`FALSE`

    return Prisma.sql`
      SELECT
        pr.id,
        pr.name,
        pr."hierarchyId",
        pr."categoryId",
        pr."isDeleted",
        pr."organizationId"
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

  private async getPerspectiveCostDetails(
    filteredProductQuery: Prisma.Sql,
    commonServiceId: number,
    date: Date,
    orgId: number,
  ) {
    const query = Prisma.sql`
      WITH monthly_cost_data AS (
        SELECT
          p.id,
          pc.id AS "perspectiveCategoryId",
          SUM(cdp."actualCostInUsd") AS "monthlyCost",
          p.name
        FROM platform_iam."Product" p
        JOIN platform_iam."PerspectiveHierarchy" ph
          ON p."hierarchyId" = ph.id AND ph."isDeleted" = FALSE
        LEFT JOIN cloud_provider_driver.cost_daily_by_product cdp
          ON p.id = cdp."productId"
          AND DATE_TRUNC('MONTH', cdp.date) = DATE_TRUNC('MONTH', ${date})
        LEFT JOIN platform_iam."PerspectiveCategory" pc
          ON p."categoryId" = pc.id
        WHERE p."isDeleted" = FALSE
          AND p."organizationId" = ${orgId}
        GROUP BY p.id, pc.id, p.name
      ),
      filtered_allocations AS (
        SELECT
          pcca.id,
          pcca."perspectiveId",
          pcca."commonCostAllocationId",
          pcca.value,
          pcca.unit,
          pcca.type
        FROM cloud_provider_driver.perspective_to_common_cost_allocation pcca
        JOIN cloud_provider_driver.common_cost_allocation cca
          ON cca.id = pcca."commonCostAllocationId"
          AND cca."commonServiceId" = ${commonServiceId}
          AND DATE_TRUNC('MONTH', cca.date) = DATE_TRUNC('MONTH', ${date})
      )
      SELECT
        p.id,
        p.name,
        fa.value,
        fa.unit,
        fa.type,
        cca."commonServiceId",
        cca.date,
        mcd."monthlyCost",
        mcd."perspectiveCategoryId"
      FROM filtered_allocations fa
      JOIN cloud_provider_driver.common_cost_allocation cca
        ON cca.id = fa."commonCostAllocationId"
      RIGHT JOIN ( ${filteredProductQuery}) p
        ON p.id = fa."perspectiveId"
      JOIN platform_iam."PerspectiveHierarchy" ph
        ON p."hierarchyId" = ph.id AND ph."isDeleted" = FALSE
      LEFT JOIN monthly_cost_data mcd
        ON mcd.id = p.id
      WHERE p."organizationId" = ${orgId}
        AND p."isDeleted" = FALSE
      ORDER BY mcd."monthlyCost" DESC NULLS LAST
    `

    const result = await this.prismaService.connectSlaveDB().$queryRaw<
      Array<{
        id: number
        name: string
        value: number
        unit: string
        type: PerspectiveType
        commonServiceId: number
        date: Date
        monthlyCost: number
        perspectiveCategoryId: string
      }>
    >(query)

    return result
  }

  private async getCostTenant(orgId: number, date: Date) {
    const query = Prisma.sql`
      SELECT
        sum(cb."amountInUsd") AS "costTenant"
      FROM
        cloud_provider_driver.cost_billing cb
      LEFT JOIN cloud_provider_driver.job_info ji
      ON
        cb."jobInfoId" = ji.id
      LEFT JOIN cloud_provider_driver.integration i
      ON
        ji."integrationId" = i.id
      WHERE
        i."orgId" = ${orgId}
        AND i."isDeleted" = FALSE
        AND date_trunc('month',cb."date") = DATE_TRUNC('MONTH', ${date})
    `
    const result = await this.prismaService.connectSlaveDB().$queryRaw<
      Array<{
        costTenant: number
      }>
    >(query)
    return result
  }

  // TODO: wip test it
  async applyCommonCostAllocation(
    user: CurrentUserInterface,
    applyCommonCostAllocationInput: ApplyCommonCostAllocationInput,
  ) {
    const commonServices = await this.getCommonServices(user.orgId)
    const commonServiceIds = commonServices.map(
      (commonService) => commonService.id,
    )

    const commonCostAllocations =
      await this.prismaService.commonCostAllocation.findMany({
        where: {
          commonServiceId: {
            in: commonServiceIds,
          },
          date: applyCommonCostAllocationInput.date,
        },
      })

    // update isApplied to true
    await this.prismaService.commonCostAllocation.updateMany({
      where: {
        id: {
          in: commonCostAllocations.map(
            (commonCostAllocation) => commonCostAllocation.id,
          ),
        },
      },
      data: {
        isApplied: true,
        lastAppliedDate: new Date(),
        updatedBy: user.id,
      },
    })

    // common service don't have common cost allocation
    // create new common cost allocation with cost share mode
    const commonServicesWithoutCostAllocation = commonServices.filter(
      (commonService) =>
        !commonCostAllocations.some(
          (commonCostAllocation) =>
            commonCostAllocation.commonServiceId === commonService.id,
        ),
    )

    for (const commonService of commonServicesWithoutCostAllocation) {
      const commonServiceCost = await this.getCommonServiceCost(
        commonService.id,
        applyCommonCostAllocationInput.date,
      )
      const perspectives = await this.getPerspectives(
        user.orgId,
        applyCommonCostAllocationInput.date,
      )
      const totalCost = perspectives.reduce(
        (acc, perspective) => acc + perspective.monthlyCost,
        0,
      )
      const costShares = perspectives.map((perspective) => ({
        perspectiveId: perspective.id,
        costSharePercent: (perspective.monthlyCost / totalCost) * 100,
        amountInUsd: (perspective.monthlyCost / totalCost) * commonServiceCost,
      }))

      const commonCostAllocation =
        await this.prismaService.commonCostAllocation.create({
          data: {
            commonServiceId: commonService.id,
            date: applyCommonCostAllocationInput.date,
            type: CostAllocationType.COST_SHARE,
            perspective: {
              createMany: {
                data: costShares.map((costShare) => ({
                  perspectiveId: costShare.perspectiveId,
                  value: costShare.costSharePercent,
                  unit: 'PERCENT',
                  amountInUsd: costShare.amountInUsd,
                  createdBy: user.id,
                })),
              },
            },
            createdBy: user.id,
            isApplied: true,
            lastAppliedDate: new Date(),
          },
        })
    }

    return true
  }

  async moveCostAllocationConfig(
    fromMonth: Date,
    toMonth: Date,
    isReset: boolean,
    commonServiceId?: number[],
  ) {
    const fromFirstDay = moment.utc(fromMonth).startOf('month').toDate()
    const toFirstDay = moment.utc(toMonth).startOf('month').toDate()

    // Get all cost allocation configs in the fromMonth
    const costAllocationConfigs =
      await this.prismaService.commonCostAllocation.findMany({
        where: {
          date: fromFirstDay,
          commonServiceId: commonServiceId
            ? { in: commonServiceId }
            : undefined,
        },
        include: {
          perspective: true,
        },
      })

    this.logger.log(
      `Number of cost allocation configs: ${costAllocationConfigs.length}`,
    )
    // Create new cost allocation configs in the toMonth
    await Promise.all(
      costAllocationConfigs.map(async (costAllocationConfig) => {
        if (costAllocationConfig.type === CostAllocationType.CUSTOM) {
          costAllocationConfig.perspective =
            costAllocationConfig.perspective.map((p) => {
              // Reset value and amountInUsd when moving to next month
              if (
                p.type === PerspectiveDiscountConfigType.BY_VALUE &&
                isReset
              ) {
                p.value = 0
                p.amountInUsd = 0
              }
              return p
            })
        }
        const data = {
          commonServiceId: costAllocationConfig.commonServiceId,
          type: costAllocationConfig.type,
          perspective: {
            createMany: {
              data: costAllocationConfig.perspective.map((p) => ({
                perspectiveId: p.perspectiveId,
                value: p.value,
                unit: p.unit,
                amountInUsd: p.amountInUsd,
                type: p.type,
              })),
            },
          },
          date: toFirstDay,
          lastAppliedDate: toFirstDay,
          isApplied: true,
        }
        await this.prismaService.commonCostAllocation.upsert({
          where: {
            commonServiceId_date: {
              commonServiceId: data.commonServiceId,
              date: data.date,
            },
          },
          create: data,
          update: {
            lastAppliedDate: toFirstDay,
            perspective: {
              deleteMany: {},
              createMany: {
                data: data.perspective.createMany.data,
              },
            },
            type: data.type,
            isApplied: true,
          },
        })
      }),
    )
  }

  private async getPerspectivesCostFromDateRange(
    orgId: number,
    date: Date,
  ): Promise<
    Array<{
      id: number
      monthlyCost: number
      name: string
      perspectiveCategoryId: string
    }>
  > {
    const fromDate = moment.utc(date).startOf('month').toDate()
    const toDate = moment.utc(date).endOf('month').toDate()

    // TODO: discuss with Product Team this case, currently on our design we can not auto create cost allocation for DRL
    const drlConfigQuery =
      process.env.DRL_ORG_ID && orgId === Number(process.env.DRL_ORG_ID)
        ? Prisma.sql`
      AND p."categoryId" IN (9,11)
      and p.id != 2526
      `
        : Prisma.sql`AND TRUE`

    const query = Prisma.sql`
      SELECT
          p.id,
          pc.id AS "perspectiveCategoryId",
          sum(cdp."onDemandCostInUsd") AS "monthlyCost",
          p.name
      FROM
          platform_iam."Product" p
      JOIN platform_iam."PerspectiveHierarchy" ph
          ON p."hierarchyId" = ph.id
          AND ph."isDeleted" = FALSE
      LEFT JOIN platform_iam."PerspectiveCategory" pc
          ON p."categoryId" = pc.id
      LEFT JOIN cloud_provider_driver.cost_daily_by_product cdp
          ON p.id = cdp."productId"
      WHERE
          p."organizationId" = ${orgId}
            AND cdp."date" >= ${fromDate}
        AND cdp."date" <= ${toDate}
          AND p."isDeleted" = FALSE
          ${drlConfigQuery}
      GROUP BY
          p.id,
          pc.id,
          p."name"
      ORDER BY
          "monthlyCost" DESC NULLS LAST;
    `

    return this.prismaService.connectSlaveDB().$queryRaw<
      Array<{
        id: number
        monthlyCost: number
        name: string
        perspectiveCategoryId: string
      }>
    >(query)
  }

  private async getPerspectives(
    orgId: number,
    date: Date,
  ): Promise<
    Array<{
      id: number
      monthlyCost: number
      name: string
      perspectiveCategoryId: string
      type: CostAllocationType
    }>
  > {
    const query = Prisma.sql`
      SELECT
        p.id,
        pc.id as "perspectiveCategoryId",
        SUM(cdp."actualCostInUsd") as "monthlyCost",
        p.name,
        MAX(cca.type) AS type
      FROM platform_iam."Product" p
        JOIN platform_iam."PerspectiveHierarchy" ph
          ON p."hierarchyId" = ph.id AND ph."isDeleted" = FALSE
        LEFT JOIN platform_iam."PerspectiveCategory" pc ON p."categoryId" = pc.id
        LEFT JOIN cloud_provider_driver.cost_daily_by_product cdp ON p.id = cdp."productId"
        LEFT JOIN cloud_provider_driver.perspective_to_common_cost_allocation ptcca ON ptcca."perspectiveId" = p.id
        LEFT JOIN cloud_provider_driver.common_cost_allocation cca ON cca.id = ptcca."commonCostAllocationId"
          AND DATE_TRUNC ('MONTH', cca.date) = DATE_TRUNC ('MONTH', ${date})

      WHERE p."organizationId" = ${orgId}
        AND (DATE_TRUNC('MONTH', cdp.date) = DATE_TRUNC('MONTH', ${date}) OR cdp.date IS NULL)
        AND p."isDeleted" = FALSE
      GROUP BY p.id, pc.id
      ORDER BY "monthlyCost" DESC NULLS LAST;
    `

    return this.prismaService.connectSlaveDB().$queryRaw<
      Array<{
        id: number
        monthlyCost: number
        name: string
        perspectiveCategoryId: string
        type: CostAllocationType
      }>
    >(query)
  }

  private async getCommonServiceCost(
    commonServiceId: number,
    date: Date,
  ): Promise<number> {
    const query = Prisma.sql`
          SELECT SUM(cdc."onDemandCostInUsd") as "amount"
          FROM platform_iam."CommonService" c
          LEFT JOIN cloud_provider_driver.cost_daily_by_common_service cdc ON c.id = cdc."commonServiceId"
          WHERE cdc."commonServiceId" = ${commonServiceId}
            AND DATE_TRUNC('MONTH', cdc.date) = DATE_TRUNC('MONTH', ${date})
          GROUP BY DATE_TRUNC('MONTH', cdc.date);
        `
    const commonServiceCost = await this.prismaService
      .connectSlaveDB()
      .$queryRaw<
        Array<{
          amount: number
        }>
      >(query)
    if (commonServiceCost.length === 0) {
      this.logger.warn('Common service cost not found', commonServiceId)
      return 0
    }

    return commonServiceCost[0].amount
  }

  private async createOrUpdateCustomCostAllocation(
    commonServiceId: number,
    date: Date,
    type: CostAllocationType,
    currentUser?: CurrentUserInterface,
  ) {
    return this.prismaService.commonCostAllocation.upsert({
      where: {
        commonServiceId_date: {
          commonServiceId,
          date,
        },
      },
      create: {
        commonServiceId,
        date,
        type,
        createdBy: currentUser?.id,
      },
      update: {
        type,
        updatedBy: currentUser?.id,
      },
    })
  }

  async getAppliedCommonServices(
    orgId: number,
    date: Date,
  ): Promise<
    {
      commonServiceId: number
    }[]
  > {
    const query = Prisma.sql`
    SELECT
      cca."commonServiceId"
    FROM
      cloud_provider_driver.perspective_to_common_cost_allocation ptcca
    LEFT JOIN cloud_provider_driver.common_cost_allocation cca
    ON
      ptcca."commonCostAllocationId" = cca.id
    LEFT JOIN platform_iam."CommonService" cs
    ON
      cs.id = cca."commonServiceId"
    WHERE
      cs."isDeleted" = FALSE
      AND cs."organizationId" = ${orgId}
      AND cca."isApplied" = TRUE
      AND (cca."date" >= ${date})
    GROUP BY cca."commonServiceId"
    `
    return this.prismaService.$queryRaw<
      {
        commonServiceId: number
      }[]
    >(query)
  }

  private async createCommonCostForDRL(
    perspectives: PerspectiveCostAllocation[],
    commonServiceId: number,
    date: Date,
  ) {
    const commonService = await this.getCommonServiceCost(commonServiceId, date)

    // Get perspective  by orgId

    // Sum all Perspectives cost
    const totalCost = perspectives.reduce(
      (acc, perspective) => acc + perspective.monthlyCost,
      0,
    )

    // Calculate the share of total cost for each perspective
    const costShares = perspectives.map((perspective) => ({
      perspectiveId: perspective.id,
      costSharePercent: (perspective.monthlyCost / totalCost) * 100,
      amountInUsd: (perspective.monthlyCost / totalCost) * commonService,
    }))

    const commonCostAllocation = await this.createOrUpdateCustomCostAllocation(
      commonServiceId,
      date,
      CostAllocationType.CUSTOM,
    )

    // remove all perspective cost allocation
    // create new perspective cost allocation
    await this.prismaService.perspectiveToCommonCostAllocation.deleteMany({
      where: {
        commonCostAllocationId: commonCostAllocation.id,
      },
    })
    const batchOperations = []

    for (const costShare of costShares) {
      batchOperations.push(
        this.prismaService.perspectiveToCommonCostAllocation.upsert({
          where: {
            commonCostAllocationId_perspectiveId: {
              commonCostAllocationId: commonCostAllocation.id,
              perspectiveId: costShare.perspectiveId,
            },
          },
          create: {
            commonCostAllocationId: commonCostAllocation.id,
            perspectiveId: costShare.perspectiveId,
            value: costShare.costSharePercent,
            unit: CostAllocationUnit.PERCENT,
            amountInUsd: costShare.amountInUsd,
          },
          update: {
            value: costShare.costSharePercent,
            unit: CostAllocationUnit.PERCENT,
            amountInUsd: costShare.amountInUsd,
          },
        }),
      )
    }

    await this.prismaService.$transaction(batchOperations)

    return {
      commonCostAllocationId: commonCostAllocation.id,
    }
  }

  async autoCreateCommonCostAllocationForDRL(range: DateRange) {
    const ORG_ID = Number(process.env.DRL_ORG_ID)

    if (!ORG_ID) {
      this.logger.warn('DRL_ORG_ID not found')
      return
    }

    const startDateOfCurrentMonth = moment
      .utc(range.from)
      .startOf('month')
      .toDate()

    const startDateOfPreviousMonth = moment
      .utc(range.from)
      .subtract(1, 'month')
      .startOf('month')
      .toDate()

    let appliedCs = await this.getAppliedCommonServices(
      ORG_ID,
      startDateOfCurrentMonth,
    )

    // if this month not config yet, take the previous month
    if (!appliedCs.length) {
      appliedCs = await this.getAppliedCommonServices(
        ORG_ID,
        startDateOfPreviousMonth,
      )
    }
    // if previous still not config, return
    if (!appliedCs) {
      return
    }
    const perspectives = await this.getPerspectivesCostFromDateRange(
      ORG_ID,
      startDateOfCurrentMonth,
    )

    for (const commonService of appliedCs) {
      await this.createCommonCostForDRL(
        perspectives,
        commonService.commonServiceId,
        startDateOfCurrentMonth,
      )
    }
  }

  private async getCommonServices(orgId: number): Promise<
    Array<{
      id: number
    }>
  > {
    const query = Prisma.sql`
    SELECT c.id
      FROM platform_iam."CommonService" c
      WHERE c."organizationId" = ${orgId}
        AND c."isDeleted" = FALSE;
    `
    return this.prismaService
      .connectSlaveDB()
      .$queryRaw<Array<{ id: number }>>(query)
  }

  private async autoCreateCommonCostAllocation(
    user: CurrentUserInterface,
    date: Date,
  ): Promise<number> {
    // find all common service don't have cost allocation
    // create new cost allocation with cost share mode
    const query = Prisma.sql`
      SELECT c.id, c.name
      FROM platform_iam."CommonService" c
      LEFT JOIN cloud_provider_driver.common_cost_allocation cca
      ON c.id = cca."commonServiceId" AND cca.date = DATE_TRUNC('MONTH', ${date})
      WHERE cca.id IS NULL
        AND c."organizationId" = ${user.orgId}
        AND c."isDeleted" = FALSE;
    `
    const commonServicesWithoutCostAllocation = await this.prismaService
      .connectSlaveDB()
      .$queryRaw<
        Array<{
          id: number
          name: string
        }>
      >(query)

    const perspectives = await this.getPerspectives(user.orgId, date)
    const totalCost = perspectives.reduce((acc, perspective) => {
      if (
        perspective.type === CostAllocationType.COST_SHARE ||
        !perspective.type
      ) {
        return acc + perspective.monthlyCost
      }

      return acc
    }, 0)

    for (const commonService of commonServicesWithoutCostAllocation) {
      const commonServiceCost = await this.getCommonServiceCost(
        commonService.id,
        date,
      )

      const costShares = perspectives.map((perspective) => ({
        perspectiveId: perspective.id,
        costSharePercent: (perspective.monthlyCost / totalCost) * 100,
        amountInUsd: (perspective.monthlyCost / totalCost) * commonServiceCost,
      }))

      await this.prismaService.commonCostAllocation.create({
        data: {
          commonServiceId: commonService.id,
          date,
          type: CostAllocationType.COST_SHARE,
          perspective: {
            createMany: {
              data: costShares.map((costShare) => ({
                perspectiveId: costShare.perspectiveId,
                value: costShare.costSharePercent || 0,
                unit: 'PERCENT',
                amountInUsd: costShare.amountInUsd || 0,
                createdBy: user.id,
              })),
            },
          },
          createdBy: user.id,
          isApplied: true,
          lastAppliedDate: new Date(),
        },
      })
    }

    return commonServicesWithoutCostAllocation.length
  }
}
