import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import moment from 'moment'

import { Prisma } from '@prisma/client'

import { PrismaService } from '@modules/prisma/prisma.service'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

import { SharedService } from '@modules/shared/shared.service'

import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'

import _ from 'lodash'

import { CostAndUsageService } from '@modules/cost-and-usage/cost-and-usage.service'
import { CurrencyService } from '@modules/currency/currency.service'

import {
  DynamicPerspectiveDetail,
  PerspectiveCostTrend,
  PerspectiveCostTrendArgs,
  PerspectiveInfo,
  PerspectiveInfoArgs,
} from './dto/dynamic-perspective.dto'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'

@Injectable()
export class DynamicPerspectiveService {
  private readonly logger = new Logger(DynamicPerspectiveService.name)

  constructor(
    private readonly prismaService: PrismaService,
    private readonly sharedService: SharedService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
    private readonly redisCacheService: RedisCacheService,
    private readonly costAndUsageService: CostAndUsageService,
    private readonly currencyService: CurrencyService,
  ) {}

  async findDynamicPerspectiveInfo(
    orgId: number,
    dto: PerspectiveInfoArgs,
  ): Promise<PerspectiveInfo> {
    try {
      const { perspectiveId } = dto

      if (!perspectiveId) {
        // Return root hierarchy (no path, matching orgId)
        const rootHierarchy = await this.prismaService.$queryRaw<
          Array<{
            id: number
            name: string
            path: string | null
          }>
        >`
        SELECT id, name, path
        FROM platform_iam."PerspectiveHierarchy"
        WHERE "organizationId" = ${orgId}
          AND path IS NULL
          AND "isDeleted" = false
        LIMIT 1
      `

        if (!rootHierarchy || rootHierarchy.length === 0) {
          throw new BadRequestException('Root perspective not found')
        }

        const root = rootHierarchy[0]

        // Get children of root (both hierarchies and products)
        const children = await this.getChildren(root.id, orgId, null)

        // Get nested levels starting from level 1
        const nestedLevels = await this.getNestedLevels(root.id, orgId, null, 1)

        return {
          id: root.id,
          level: 0,
          name: root.name,
          path: root.path,
          type: 'org',
          nestedLevels,
          children,
        }
      }

      // Check if perspectiveId is a hierarchy or product
      const hierarchy = await this.prismaService.$queryRaw<
        Array<{
          id: number
          name: string
          path: string | null
        }>
      >`
      SELECT id, name, path
      FROM platform_iam."PerspectiveHierarchy"
      WHERE id = ${perspectiveId}
        AND "organizationId" = ${orgId}
        AND "isDeleted" = false
    `

      if (hierarchy && hierarchy.length > 0) {
        // It's a hierarchy (type='org')
        const node = hierarchy[0]
        const level = this.calculateLevel(node.path)

        const children = await this.getChildren(node.id, orgId, node.path)
        const nestedLevels = await this.getNestedLevels(
          node.id,
          orgId,
          node.path,
          level + 1,
        )

        return {
          id: node.id,
          level,
          name: node.name,
          path: node.path,
          type: 'org',
          nestedLevels,
          children,
        }
      }

      // Check if it's a product (type='entity')
      const product = await this.prismaService.$queryRaw<
        Array<{
          id: number
          name: string
          hierarchyId: number | null
        }>
      >`
      SELECT p.id, p.name, p."hierarchyId"
      FROM platform_iam."Product" p
      WHERE p.id = ${perspectiveId}
        AND p."organizationId" = ${orgId}
        AND p."isDeleted" = false
    `

      if (product && product.length > 0) {
        const node = product[0]

        // Get the hierarchy to calculate level
        let level = 0
        if (node.hierarchyId) {
          const parentHierarchy = await this.prismaService.$queryRaw<
            Array<{ path: string | null }>
          >`
          SELECT path
          FROM platform_iam."PerspectiveHierarchy"
          WHERE id = ${node.hierarchyId}
            AND "isDeleted" = false
        `
          if (parentHierarchy && parentHierarchy.length > 0) {
            level = this.calculateLevel(parentHierarchy[0].path) + 1
          }
        }

        // Products don't have children, so return empty arrays
        return {
          id: node.id,
          level,
          name: node.name,
          type: 'entity',
          nestedLevels: [],
          children: [],
        }
      }

      throw new BadRequestException('Perspective not found')
    } catch (e) {
      this.logger.log('Error findDynamicPerspectiveInfo: ', e)
    }
  }

  private calculateLevel(path: string | null): number {
    if (!path) return 0
    return path.split('/').length
  }

  /**
   * Get root hierarchy for an organization
   */
  private async getRootHierarchy(orgId: number) {
    const rootHierarchy = await this.prismaService.$queryRaw<
      Array<{
        id: number
        name: string
        path: string | null
      }>
    >`
      SELECT id, name, path
      FROM platform_iam."PerspectiveHierarchy"
      WHERE "organizationId" = ${orgId}
        AND path IS NULL
        AND "isDeleted" = false
      LIMIT 1
    `

    if (!rootHierarchy || rootHierarchy.length === 0) {
      throw new BadRequestException('Root perspective not found')
    }

    return rootHierarchy[0]
  }

  /**
   * Get specific hierarchy by ID
   */
  private async getHierarchyById(hierarchyId: number, orgId: number) {
    const hierarchy = await this.prismaService.$queryRaw<
      Array<{
        id: number
        name: string
        path: string | null
      }>
    >`
      SELECT id, name, path
      FROM platform_iam."PerspectiveHierarchy"
      WHERE id = ${hierarchyId}
        AND "organizationId" = ${orgId}
        AND "isDeleted" = false
    `

    if (!hierarchy || hierarchy.length === 0) {
      throw new BadRequestException('Hierarchy not found')
    }

    return hierarchy[0]
  }

  /**
   * Get hierarchy data (root or specific)
   */
  private async getHierarchyData(
    perspectiveId: number | null | undefined,
    orgId: number,
  ) {
    if (!perspectiveId) {
      return await this.getRootHierarchy(orgId)
    }
    return await this.getHierarchyById(perspectiveId, orgId)
  }

  /**
   * Get product by ID
   */
  private async getProductById(productId: number, orgId: number) {
    const product = await this.prismaService.$queryRaw<
      Array<{
        id: number
        name: string
        hierarchyId?: number | null
      }>
    >`
      SELECT p.id, p.name, p."hierarchyId"
      FROM platform_iam."Product" p
      WHERE p.id = ${productId}
        AND p."organizationId" = ${orgId}
        AND p."isDeleted" = false
    `

    if (!product || product.length === 0) {
      throw new BadRequestException('Product not found')
    }

    return product[0]
  }

  /**
   * Get all descendant product IDs for a hierarchy
   */
  private async getDescendantProductIds(
    hierarchyId: number,
    hierarchyPath: string | null,
    orgId: number,
  ): Promise<number[]> {
    const pathPattern = hierarchyPath
      ? `${hierarchyPath}/${hierarchyId}%`
      : `${hierarchyId}%`

    const descendantProducts = await this.prismaService.$queryRaw<
      Array<{ productId: number }>
    >`
      SELECT DISTINCT p.id as "productId"
      FROM platform_iam."Product" p
      LEFT JOIN platform_iam."PerspectiveHierarchy" h ON p."hierarchyId" = h.id
      WHERE p."organizationId" = ${orgId}
        AND p."isDeleted" = false
        AND (h."isDeleted" = false OR h.id IS NULL)
        AND (
          p."hierarchyId" = ${hierarchyId}
          OR (h.path LIKE ${pathPattern} OR h.path || '/' || h.id LIKE ${pathPattern})
        )
    `

    return descendantProducts.map((p) => p.productId)
  }

  /**
   * Get date range with month-to-date defaults
   */
  private getDateRange(fromDate?: Date, toDate?: Date) {
    return {
      fromDate: fromDate
        ? moment(fromDate).toDate()
        : moment().startOf('month').toDate(),
      toDate: toDate ? moment(toDate).toDate() : moment().toDate(),
    }
  }

  /**
   * Get cost data for products (total cost and anomaly count)
   */
  private async getCostData(
    productIds: number[],
    orgId: number,
    fromDate: Date,
    toDate: Date,
  ) {
    const costData = await this.prismaService.$queryRaw<
      Array<{
        totalCost: number
        anomalyCount: bigint
      }>
    >`
      SELECT
        COALESCE(SUM("actualCostInUsd"), 0) as "totalCost",
        COUNT(DISTINCT CASE WHEN "isAnomaly" = true THEN "productId" END) as "anomalyCount"
      FROM cloud_provider_driver."cost_daily_by_product"
      WHERE "productId" = ANY(${productIds}::int[])
        AND "orgId" = ${orgId}
        AND date >= ${fromDate}
        AND date <= ${toDate}
    `

    return {
      spendToDate: costData[0]?.totalCost || 0,
      anomaly: Number(costData[0]?.anomalyCount || 0),
    }
  }

  /**
   * Get cost data for a single product with anomaly flag
   */
  private async getProductCostData(
    productId: number,
    orgId: number,
    fromDate: Date,
    toDate: Date,
  ) {
    const costData = await this.prismaService.$queryRaw<
      Array<{
        totalCost: number
        hasAnomaly: boolean
      }>
    >`
      SELECT
        COALESCE(SUM("actualCostInUsd"), 0) as "totalCost",
        COALESCE(bool_or("isAnomaly"), false) as "hasAnomaly"
      FROM cloud_provider_driver."cost_daily_by_product"
      WHERE "productId" = ${productId}
        AND "orgId" = ${orgId}
        AND date >= ${fromDate}
        AND date <= ${toDate}
    `

    return {
      spendToDate: costData[0]?.totalCost || 0,
      anomaly: costData[0]?.hasAnomaly ? 1 : 0,
    }
  }

  /**
   * Get budgets for products and sum valid ones
   */
  private async getBudgetTotal(productIds: number[], orgId: number) {
    const budgetData = await this.prismaService.$queryRaw<
      Array<{
        amount: number
        expiryDate: Date
      }>
    >`
      SELECT DISTINCT b.amount, b."expiryDate"
      FROM platform_budget."Budget" b
      LEFT JOIN platform_budget."BudgetScope" bs ON bs."budgetId" = b.id
      LEFT JOIN platform_budget."BudgetScopeFilter" bsf ON bsf."scopeId" = bs.id
      WHERE b."orgId" = ${orgId}
        AND b."isDeleted" = false
        AND bsf.type = 'PERSPECTIVE'::platform_budget."FilterType"
        AND b.frequency = 'MONTHLY'::platform_budget."Frequency"
        AND EXISTS (
          SELECT 1
          FROM jsonb_array_elements_text(bsf."values") vals
          WHERE vals::integer = ANY(${productIds}::int[])
        )
    `

    const totalBudget = budgetData
      .filter((b) => moment(b.expiryDate).isAfter(moment()))
      .reduce((sum, b) => sum + Number(b.amount), 0)

    return totalBudget > 0 ? totalBudget : undefined
  }

  /**
   * Get rules for a product
   */
  private async getProductRules(productId: number) {
    const rulesData = await this.prismaService.$queryRaw<
      Array<{
        type: string
        operator: string
        order: number
        values: any
      }>
    >`
      SELECT PFR.type, PFR.operator, PFR."order", PFR.values
      FROM platform_iam."Product" p
      LEFT JOIN platform_iam."ProductFilterScope" PFS ON p.id = PFS."productId"
      LEFT JOIN platform_iam."ProductFilterRule" PFR ON PFS.id = PFR."productFilterScopeId"
      WHERE p.id = ${productId}
        AND PFR.id IS NOT NULL
      ORDER BY PFR."order" ASC
    `

    return rulesData.map((rule) => ({
      type: rule.type,
      operator: rule.operator,
      order: rule.order,
      values: rule.values,
    }))
  }

  private async getChildren(
    hierarchyId: number,
    orgId: number,
    currentPath: string | null,
  ) {
    const pathPattern = currentPath
      ? `${currentPath}/${hierarchyId}`
      : `${hierarchyId}`

    // Get child hierarchies
    const childHierarchies = await this.prismaService.$queryRaw<
      Array<{
        id: number
        name: string
        type: 'org' | 'entity'
      }>
    >`
      SELECT
        id,
        name,
        'org'::"text" as type
      FROM platform_iam."PerspectiveHierarchy"
      WHERE "organizationId" = ${orgId}
        AND path = ${pathPattern}
        AND "isDeleted" = false
    `

    // Get child products
    const childProducts = await this.prismaService.$queryRaw<
      Array<{
        id: number
        name: string
        type: 'org' | 'entity'
      }>
    >`
      SELECT
        id,
        name,
        'entity'::"text" as type
      FROM platform_iam."Product"
      WHERE "organizationId" = ${orgId}
        AND "hierarchyId" = ${hierarchyId}
        AND "isDeleted" = false
    `

    return [...childHierarchies, ...childProducts]
  }

  private async getNestedLevels(
    hierarchyId: number,
    orgId: number,
    currentPath: string | null,
    startLevel: number,
  ) {
    const pathValue = currentPath
      ? `${currentPath}/${hierarchyId}`
      : `${hierarchyId}`

    const nestedLevels = await this.prismaService.$queryRaw<
      Array<{
        level: number
        count: bigint
      }>
    >`
      WITH RECURSIVE hierarchy_tree AS (
        -- Direct children hierarchies
        SELECT
          id,
          path,
          ${Prisma.raw(startLevel.toString())}::integer as level
        FROM platform_iam."PerspectiveHierarchy"
        WHERE "organizationId" = ${orgId}
          AND path = ${pathValue}
          AND "isDeleted" = false

        UNION ALL

        -- Recursive children
        SELECT
          h.id,
          h.path,
          ht.level + 1
        FROM platform_iam."PerspectiveHierarchy" h
        INNER JOIN hierarchy_tree ht ON h.path LIKE CONCAT(ht.path, '/', ht.id)
        WHERE h."organizationId" = ${orgId}
          AND h."isDeleted" = false
      ),
      level_counts AS (
        -- Count hierarchies at each level
        SELECT
          level,
          COUNT(*) as count
        FROM hierarchy_tree
        GROUP BY level

        UNION ALL

        -- Count products directly attached to the current hierarchy (level 1)
        SELECT
          ${Prisma.raw(startLevel.toString())}::integer as level,
          COUNT(p.id) as count
        FROM platform_iam."Product" p
        WHERE p."organizationId" = ${orgId}
          AND p."hierarchyId" = ${hierarchyId}
          AND p."isDeleted" = false

        UNION ALL

        -- Count products at nested levels
        SELECT
          ht.level + 1 as level,
          COUNT(p.id) as count
        FROM hierarchy_tree ht
        INNER JOIN platform_iam."Product" p ON p."hierarchyId" = ht.id
        WHERE p."organizationId" = ${orgId}
          AND p."isDeleted" = false
        GROUP BY ht.level + 1
      )
      SELECT
        level::integer as level,
        SUM(count)::bigint as count
      FROM level_counts
      GROUP BY level
      ORDER BY level
    `

    return nestedLevels.map((nl) => ({
      level: Number(nl.level),
      count: Number(nl.count),
    }))
  }

  async getDynamicPerspectiveDetail(
    orgId: number,
    dto: PerspectiveInfoArgs,
  ): Promise<DynamicPerspectiveDetail> {
    const { perspectiveId, type } = dto

    if (type === 'entity') {
      return await this.getEntityPerspectiveDetail(perspectiveId, orgId)
    }

    return await this.getOrgPerspectiveDetail(perspectiveId, orgId)
  }

  /**
   * Get perspective detail for entity (product) type
   */
  private async getEntityPerspectiveDetail(
    perspectiveId: number,
    orgId: number,
  ): Promise<DynamicPerspectiveDetail> {
    const productData = await this.getProductById(perspectiveId, orgId)
    const { fromDate, toDate } = this.getDateRange()

    // Get cost, budget, and rules
    const { spendToDate, anomaly } = await this.getProductCostData(
      perspectiveId,
      orgId,
      fromDate,
      toDate,
    )
    const budget = await this.getBudgetTotal([perspectiveId], orgId)
    const rules = await this.getProductRules(perspectiveId)

    return {
      id: productData.id,
      name: productData.name,
      type: 'entity',
      totalChildren: 0,
      budget,
      anomaly,
      spendToDate,
      currency: CurrencyUnit.USD,
      rules: rules.length > 0 ? rules : [],
    }
  }

  /**
   * Get perspective detail for org (hierarchy) type
   */
  private async getOrgPerspectiveDetail(
    perspectiveId: number | null | undefined,
    orgId: number,
  ): Promise<DynamicPerspectiveDetail> {
    const hierarchyData = await this.getHierarchyData(perspectiveId, orgId)
    const productIds = await this.getDescendantProductIds(
      hierarchyData.id,
      hierarchyData.path,
      orgId,
    )

    if (productIds.length === 0) {
      return {
        id: hierarchyData.id,
        name: hierarchyData.name,
        path: hierarchyData.path,
        type: 'org',
        totalChildren: 0,
        anomaly: 0,
        spendToDate: 0,
        currency: CurrencyUnit.USD,
        rules: [],
      }
    }

    const { fromDate, toDate } = this.getDateRange()
    const { spendToDate, anomaly } = await this.getCostData(
      productIds,
      orgId,
      fromDate,
      toDate,
    )
    const budget = await this.getBudgetTotal(productIds, orgId)

    return {
      id: hierarchyData.id,
      name: hierarchyData.name,
      path: hierarchyData.path,
      type: 'org',
      totalChildren: productIds.length,
      budget,
      anomaly,
      spendToDate,
      currency: CurrencyUnit.USD,
      rules: [],
    }
  }

  async getDynamicPerspectiveCostTrend(
    orgId: number,
    dto: PerspectiveCostTrendArgs,
  ): Promise<PerspectiveCostTrend[]> {
    const { perspectiveId, type, granularity = CostGranularityEnum.DAILY } = dto

    // Set date range - default to month-to-date
    const fromDate = dto.fromDate
      ? moment(dto.fromDate).toDate()
      : moment().startOf('month').toDate()
    const toDate = dto.toDate ? moment(dto.toDate).toDate() : moment().toDate()

    let productIds: number[] = []

    if (type === 'entity') {
      // Single product
      const product = await this.prismaService.$queryRaw<Array<{ id: number }>>`
        SELECT p.id
        FROM platform_iam."Product" p
        WHERE p.id = ${perspectiveId}
          AND p."organizationId" = ${orgId}
          AND p."isDeleted" = false
      `

      if (!product || product.length === 0) {
        throw new BadRequestException('Product not found')
      }

      productIds = [product[0].id]
    } else {
      // type === 'org' - get all descendant products
      let hierarchyData
      let hierarchyPath: string | null = null

      if (!perspectiveId) {
        // Root hierarchy
        const rootHierarchy = await this.prismaService.$queryRaw<
          Array<{
            id: number
            path: string | null
          }>
        >`
          SELECT id, path
          FROM platform_iam."PerspectiveHierarchy"
          WHERE "organizationId" = ${orgId}
            AND path IS NULL
            AND "isDeleted" = false
          LIMIT 1
        `

        if (!rootHierarchy || rootHierarchy.length === 0) {
          throw new BadRequestException('Root perspective not found')
        }

        hierarchyData = rootHierarchy[0]
      } else {
        // Specific hierarchy
        const hierarchy = await this.prismaService.$queryRaw<
          Array<{
            id: number
            path: string | null
          }>
        >`
          SELECT id, path
          FROM platform_iam."PerspectiveHierarchy"
          WHERE id = ${perspectiveId}
            AND "organizationId" = ${orgId}
            AND "isDeleted" = false
        `

        if (!hierarchy || hierarchy.length === 0) {
          throw new BadRequestException('Hierarchy not found')
        }

        hierarchyData = hierarchy[0]
        hierarchyPath = hierarchyData.path
      }

      // Build the path pattern for descendants
      const pathPattern = hierarchyPath
        ? `${hierarchyPath}/${hierarchyData.id}%`
        : `${hierarchyData.id}%`

      // Get all descendant product IDs
      const descendantProducts = await this.prismaService.$queryRaw<
        Array<{ productId: number }>
      >`
        SELECT DISTINCT p.id as "productId"
        FROM platform_iam."Product" p
        LEFT JOIN platform_iam."PerspectiveHierarchy" h ON p."hierarchyId" = h.id
        WHERE p."organizationId" = ${orgId}
          AND p."isDeleted" = false
          AND (h."isDeleted" = false OR h.id IS NULL)
          AND (
            p."hierarchyId" = ${hierarchyData.id}
            OR (h.path LIKE ${pathPattern} OR h.path || '/' || h.id LIKE ${pathPattern})
          )
      `

      productIds = descendantProducts.map((p) => p.productId)
    }

    if (productIds.length === 0) {
      return []
    }

    // Build granularity grouping query
    let dateGrouping: string
    switch (granularity) {
      case CostGranularityEnum.WEEKLY:
        dateGrouping = "DATE_TRUNC('week', date)"
        break
      case CostGranularityEnum.MONTHLY:
        dateGrouping = "DATE_TRUNC('month', date)"
        break
      case CostGranularityEnum.DAILY:
      default:
        dateGrouping = 'date'
        break
    }

    // Get cost trend data
    const costTrend = await this.prismaService.$queryRaw<
      Array<{
        date: Date
        totalCost: number
      }>
    >`
      SELECT
        ${Prisma.raw(dateGrouping)} as date,
        COALESCE(SUM("actualCostInUsd"), 0) as "totalCost"
      FROM cloud_provider_driver."cost_daily_by_product"
      WHERE "productId" = ANY(${productIds}::int[])
        AND "orgId" = ${orgId}
        AND date >= ${fromDate}
        AND date <= ${toDate}
      GROUP BY ${Prisma.raw(dateGrouping)}
      ORDER BY date ASC
    `

    return costTrend.map((item) => ({
      type: 'Spend',
      label: moment(item.date).toISOString(),
      value: Number(item.totalCost),
      unit: 'USD',
    }))
  }
}
