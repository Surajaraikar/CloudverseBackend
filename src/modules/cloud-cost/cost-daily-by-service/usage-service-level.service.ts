import {
  BadRequestException,
  Injectable,
  Logger,
  Inject,
  forwardRef,
} from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CostDailyService } from '@modules/cloud-cost/cost-daily/cost-daily.service'
import HttpUtils from '@utils/http.utils'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'

type IntegrationIdentityInfo = {
  id: number
  name: string
  provider: string
}

type IntegrationIdentityMaps = {
  aws: Map<string, IntegrationIdentityInfo>
  azure: Map<string, IntegrationIdentityInfo>
  gcp: Map<string, IntegrationIdentityInfo>
  oci: Map<string, IntegrationIdentityInfo>
  tencent: Map<string, IntegrationIdentityInfo>
  huawei: Map<string, IntegrationIdentityInfo>
}

@Injectable()
export class UsageServiceLevelService {
  private readonly logger = new Logger(UsageServiceLevelService.name)
  private readonly clickhouseTableExistsCache = new Map<string, boolean>()
  private readonly clickhouseTableColumnsCache = new Map<string, Set<string>>()
  constructor(
    private readonly prisma: PrismaService,
    @Inject(forwardRef(() => CostDailyService))
    private readonly costDailyService: CostDailyService,
    private readonly clickhouseService: ClickHouseService,
  ) {}

  async sync(days: number = 7, from?: Date, to?: Date, orgId?: number) {
    // Determine date range
    let fromDate: Date
    let toDate: Date
    
    if (from && to) {
      fromDate = new Date(from)
      toDate = new Date(to)
      // Set to end of day for 'to' date
      toDate.setHours(23, 59, 59, 999)
      this.logger.log(`(v2) Start service-level usage workflow from ${fromDate.toISOString()} to ${toDate.toISOString()}`)
    } else {
      toDate = new Date()
      toDate.setHours(23, 59, 59, 999)
      fromDate = new Date(toDate)
      fromDate.setDate(fromDate.getDate() - days)
      fromDate.setHours(0, 0, 0, 0)
      this.logger.log(`(v2) Start service-level usage workflow for ${days} days`)
    }
    
    const fromDateStr = fromDate.toISOString().split('T')[0]
    const toDateStr = toDate.toISOString().split('T')[0]
    
    try {
      // Step 1: Clear window 
      const orgIdFilter = orgId
        ? `AND ("orgId" = ${orgId} OR "integrationId" IN (SELECT id FROM cloud_provider_driver.integration WHERE "orgId" = ${orgId}))`
        : ''
      await this.prisma.$executeRawUnsafe(`
        DELETE FROM cloud_provider_driver.cost_daily_by_service 
        WHERE date >= '${fromDateStr}'::date AND date <= '${toDateStr}'::date
        ${orgIdFilter}
      `)

      const useClickhouse = this.shouldUseClickhouseCur(orgId)
      const identityMaps =
        useClickhouse && orgId ? await this.getIntegrationIdentityMaps(orgId) : null

      if (useClickhouse) {
        await this.syncServiceLevelFromClickhouse(
          fromDateStr,
          toDateStr,
          orgId as number,
          identityMaps!,
        )
      } else {
        // Step 2: Sync AWS
        this.logger.log('(v2) Syncing AWS service costs...')
        const awsUpdateDirect = `
        WITH aws_data AS (
          SELECT
            acu."integrationId", 
            COALESCE(
              NULLIF(TRIM(acu."product_servicename"), '\\N'),
              NULLIF(TRIM(acu."product_product_name"), '\\N'),
              NULLIF(TRIM(acu."line_item_product_code"), '\\N')
            ) AS "serviceName",
            acu."line_item_usage_start_date"::date AS date,
            SUM(acu."line_item_unblended_cost") AS "actualCost",
            SUM(acu."line_item_unblended_cost") AS "actualCostInUsd",
            'USD' AS "currencyUnit"
          FROM cloud_provider_driver.aws_cost_and_usage acu
          JOIN cloud_provider_driver.integration i ON acu."integrationId" = i.id
          WHERE acu."line_item_usage_start_date" >= '${fromDateStr}'::date
            AND acu."line_item_usage_start_date" <= '${toDateStr}'::date
            AND acu."integrationId" IS NOT NULL
            AND acu."line_item_unblended_cost" > 0
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY acu."integrationId",
            COALESCE(
              NULLIF(TRIM(acu."product_servicename"), '\\N'),
              NULLIF(TRIM(acu."product_product_name"), '\\N'),
              NULLIF(TRIM(acu."line_item_product_code"), '\\N')
            ),
            acu."line_item_usage_start_date"::date
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "actualCost" = ad."actualCost",
            "actualCostInUsd" = ad."actualCostInUsd",
            "currencyUnit" = ad."currencyUnit",
            "updatedAt" = NOW()
        FROM aws_data ad
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = ad."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds."integrationId" = ad."integrationId"
          AND cds."serviceName" = ad."serviceName"
          AND cds.date = ad.date
      `
        await this.prisma.$executeRawUnsafe(awsUpdateDirect)

        const awsInsert = `
        WITH aws_data AS (
          SELECT
            acu."integrationId", 
            COALESCE(
              NULLIF(TRIM(acu."product_servicename"), '\\N'),
              NULLIF(TRIM(acu."product_product_name"), '\\N'),
              NULLIF(TRIM(acu."line_item_product_code"), '\\N')
            ) AS "serviceName",
            acu."line_item_usage_start_date"::date AS date,
            SUM(acu."line_item_unblended_cost") AS "actualCost",
            SUM(acu."line_item_unblended_cost") AS "actualCostInUsd",
            'USD' AS "currencyUnit"
          FROM cloud_provider_driver.aws_cost_and_usage acu
          JOIN cloud_provider_driver.integration i ON acu."integrationId" = i.id
          WHERE acu."line_item_usage_start_date" >= '${fromDateStr}'::date
            AND acu."line_item_usage_start_date" <= '${toDateStr}'::date
            AND acu."integrationId" IS NOT NULL
            AND acu."line_item_unblended_cost" > 0
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY acu."integrationId",
            COALESCE(
              NULLIF(TRIM(acu."product_servicename"), '\\N'),
              NULLIF(TRIM(acu."product_product_name"), '\\N'),
              NULLIF(TRIM(acu."line_item_product_code"), '\\N')
            ),
            acu."line_item_usage_start_date"::date
        )
        INSERT INTO cloud_provider_driver.cost_daily_by_service (
          "integrationId", "serviceName", date,
          "actualCost", "actualCostInUsd", "currencyUnit",
          "impactCost", "impactPercent", "severity"
        )
        SELECT
          ad."integrationId",
          ad."serviceName",
          ad.date,
          ad."actualCost",
          ad."actualCostInUsd",
          ad."currencyUnit",
          NULL, NULL, NULL
        FROM aws_data ad
        ON CONFLICT ("integrationId", "serviceName", date)
        DO NOTHING
      `
        await this.prisma.$executeRawUnsafe(awsInsert)

        // Step 3: Sync Azure
        this.logger.log('(v2) Syncing Azure service costs...')
        const azureUpdateDirect = `
        WITH azure_data AS (
          SELECT
            acu."integrationId",
            LOWER(acu."meterCategory") AS "serviceName",
            acu.date::date AS date,
            SUM(acu."costInBillingCurrency") AS "actualCost",
            SUM(
              CASE
                WHEN acu."billingCurrencyCode" = 'USD' THEN acu."costInBillingCurrency"
                WHEN er.exchange_rate IS NOT NULL AND er.exchange_rate > 0
                  THEN acu."costInBillingCurrency" / er.exchange_rate
                ELSE 0
              END
            ) AS "actualCostInUsd",
            acu."billingCurrencyCode" AS "currencyUnit"
          FROM cloud_provider_driver.azure_cost_and_usage acu
          JOIN cloud_provider_driver.integration i ON acu."integrationId" = i.id
          LEFT JOIN bill_ops.exchange_rate er 
            ON er.currency_code = acu."billingCurrencyCode" AND er.date::date = acu.date::date
          WHERE acu."integrationId" IS NOT NULL
            AND acu."meterCategory" IS NOT NULL
            AND acu.date >= '${fromDateStr}'::date
            AND acu.date <= '${toDateStr}'::date
            AND acu."costInBillingCurrency" > 0
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY acu."integrationId", acu."meterCategory", acu.date::date, acu."billingCurrencyCode"
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "actualCost" = ad."actualCost",
            "actualCostInUsd" = ad."actualCostInUsd",
            "currencyUnit" = ad."currencyUnit",
            "updatedAt" = NOW()
        FROM azure_data ad
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = ad."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds."integrationId" = ad."integrationId"
          AND cds."serviceName" = ad."serviceName"
          AND cds.date = ad.date
      `
        await this.prisma.$executeRawUnsafe(azureUpdateDirect)

        const azureInsert = `
        WITH azure_data AS (
          SELECT
            acu."integrationId",
            LOWER(acu."meterCategory") AS "serviceName",
            acu.date::date AS date,
            SUM(acu."costInBillingCurrency") AS "actualCost",
            SUM(
              CASE
                WHEN acu."billingCurrencyCode" = 'USD' THEN acu."costInBillingCurrency"
                WHEN er.exchange_rate IS NOT NULL AND er.exchange_rate > 0
                  THEN acu."costInBillingCurrency" / er.exchange_rate
                ELSE 0
              END
            ) AS "actualCostInUsd",
            acu."billingCurrencyCode" AS "currencyUnit"
          FROM cloud_provider_driver.azure_cost_and_usage acu
          JOIN cloud_provider_driver.integration i ON acu."integrationId" = i.id
          LEFT JOIN bill_ops.exchange_rate er 
            ON er.currency_code = acu."billingCurrencyCode" AND er.date::date = acu.date::date
          WHERE acu."integrationId" IS NOT NULL
            AND acu."meterCategory" IS NOT NULL
            AND acu.date >= '${fromDateStr}'::date
            AND acu.date <= '${toDateStr}'::date
            AND acu."costInBillingCurrency" > 0
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY acu."integrationId", acu."meterCategory", acu.date::date, acu."billingCurrencyCode"
        )
        INSERT INTO cloud_provider_driver.cost_daily_by_service (
          "integrationId", "serviceName", date,
          "actualCost", "actualCostInUsd", "currencyUnit",
          "impactCost", "impactPercent", "severity"
        )
        SELECT
          ad."integrationId",
          ad."serviceName",
          ad.date,
          ad."actualCost",
          ad."actualCostInUsd",
          ad."currencyUnit",
          NULL, NULL, NULL
        FROM azure_data ad
        ON CONFLICT ("integrationId", "serviceName", date)
        DO NOTHING
      `
        await this.prisma.$executeRawUnsafe(azureInsert)

        // Step 4: Sync GCP
        this.logger.log('(v2) Syncing GCP service costs...')
        const gcpUpdateDirect = `
        WITH gcp_data AS (
          SELECT
            gcu."integrationId",
            gcu."serviceDescription" AS "serviceName",
            gcu."usageStartTime"::date AS date,
            SUM(gcu.cost) AS "actualCost",
            SUM(
              CASE
                WHEN gcu.currency = 'USD' THEN gcu.cost
                WHEN gcu."currencyConversionRate" IS NOT NULL AND gcu."currencyConversionRate" > 0
                  THEN gcu.cost / gcu."currencyConversionRate"
                ELSE 0
              END
            ) AS "actualCostInUsd",
            gcu.currency AS "currencyUnit"
          FROM cloud_provider_driver.gcp_cost_and_usage gcu
          JOIN cloud_provider_driver.integration i ON gcu."integrationId" = i.id
          WHERE gcu."usageStartTime" >= '${fromDateStr}'::date
            AND gcu."usageStartTime" <= '${toDateStr}'::date
            AND gcu."integrationId" IS NOT NULL
            AND gcu."serviceDescription" IS NOT NULL
            AND gcu.cost > 0
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY gcu."integrationId", gcu."serviceDescription", gcu."usageStartTime"::date, gcu.currency
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "actualCost" = ad."actualCost",
            "actualCostInUsd" = ad."actualCostInUsd",
            "currencyUnit" = ad."currencyUnit",
            "updatedAt" = NOW()
        FROM gcp_data ad
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = ad."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds."integrationId" = ad."integrationId"
          AND cds."serviceName" = ad."serviceName"
          AND cds.date = ad.date
      `
        await this.prisma.$executeRawUnsafe(gcpUpdateDirect)

        const gcpInsert = `
        WITH gcp_data AS (
          SELECT
            gcu."integrationId",
            gcu."serviceDescription" AS "serviceName",
            gcu."usageStartTime"::date AS date,
            SUM(gcu.cost) AS "actualCost",
            SUM(
              CASE
                WHEN gcu.currency = 'USD' THEN gcu.cost
                WHEN gcu."currencyConversionRate" IS NOT NULL AND gcu."currencyConversionRate" > 0
                  THEN gcu.cost / gcu."currencyConversionRate"
                ELSE 0
              END
            ) AS "actualCostInUsd",
            gcu.currency AS "currencyUnit"
          FROM cloud_provider_driver.gcp_cost_and_usage gcu
          JOIN cloud_provider_driver.integration i ON gcu."integrationId" = i.id
          WHERE gcu."usageStartTime" >= '${fromDateStr}'::date
            AND gcu."usageStartTime" <= '${toDateStr}'::date
            AND gcu."integrationId" IS NOT NULL
            AND gcu."serviceDescription" IS NOT NULL
            AND gcu.cost > 0
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY gcu."integrationId", gcu."serviceDescription", gcu."usageStartTime"::date, gcu.currency
        )
        INSERT INTO cloud_provider_driver.cost_daily_by_service (
          "integrationId", "serviceName", date,
          "actualCost", "actualCostInUsd", "currencyUnit",
          "impactCost", "impactPercent", "severity"
        )
        SELECT
          ad."integrationId",
          ad."serviceName",
          ad.date,
          ad."actualCost",
          ad."actualCostInUsd",
          ad."currencyUnit",
          NULL, NULL, NULL
        FROM gcp_data ad
        ON CONFLICT ("integrationId", "serviceName", date)
        DO NOTHING
      `
        await this.prisma.$executeRawUnsafe(gcpInsert)

        // Step 5: Usage aggregations
        this.logger.log('(v2) Aggregating usage per service/day...)')
        const awsUsageUpdate = `
        WITH per_day AS (
          SELECT
            acu."integrationId",
            COALESCE(
              NULLIF(TRIM(acu."product_servicename"), '\\N'),
              NULLIF(TRIM(acu."product_product_name"), '\\N'),
              NULLIF(TRIM(acu."line_item_product_code"), '\\N')
            ) AS "serviceName",
            acu."line_item_usage_start_date"::date AS date,
            COALESCE(NULLIF(TRIM(acu.pricing_unit), ''), 'Unknown') AS usage_unit,
            SUM(acu."line_item_usage_amount") AS usage_quantity,
            SUM(acu."line_item_unblended_cost") AS unit_cost
          FROM cloud_provider_driver.aws_cost_and_usage acu
          JOIN cloud_provider_driver.integration i ON acu."integrationId" = i.id
          WHERE acu."line_item_usage_start_date" >= '${fromDateStr}'::date
            AND acu."line_item_usage_start_date" <= '${toDateStr}'::date
            AND acu."integrationId" IS NOT NULL
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
          GROUP BY acu."integrationId", 
            COALESCE(
              NULLIF(TRIM(acu."product_servicename"), '\\N'),
              NULLIF(TRIM(acu."product_product_name"), '\\N'),
              NULLIF(TRIM(acu."line_item_product_code"), '\\N')
            ),
            acu."line_item_usage_start_date"::date, usage_unit
        ), unit_costs AS (
          SELECT "integrationId", "serviceName", usage_unit, SUM(unit_cost) AS total_cost
          FROM per_day
          GROUP BY "integrationId", "serviceName", usage_unit
        ), canonical AS (
          SELECT *, ROW_NUMBER() OVER (
            PARTITION BY "integrationId", "serviceName"
            ORDER BY total_cost DESC NULLS LAST
          ) AS rn
          FROM unit_costs
        ), selected AS (
          SELECT c."integrationId", c."serviceName", d.date, c.usage_unit, d.usage_quantity
          FROM canonical c
          LEFT JOIN per_day d
            ON d."integrationId" = c."integrationId"
           AND d."serviceName" = c."serviceName"
           AND d.usage_unit = c.usage_unit
          WHERE c.rn = 1
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "usageQuantity" = COALESCE(sel.usage_quantity, 0),
            "usageUnit" = sel.usage_unit,
            "updatedAt" = NOW()
        FROM selected sel
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = sel."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds."integrationId" = sel."integrationId"
          AND cds."serviceName" = sel."serviceName"
          AND cds.date = sel.date
      `
        await this.prisma.$executeRawUnsafe(awsUsageUpdate)

        const azureUsageUpdate = `
        WITH src AS (
          SELECT
            acu."integrationId",
            LOWER(acu."meterCategory") AS "serviceName",
            acu.date::date AS date,
            acu."unitOfMeasure" AS raw_unit,
            acu."quantity" AS raw_quantity,
            SUM(acu."costInBillingCurrency") AS unit_cost
          FROM cloud_provider_driver.azure_cost_and_usage acu
          JOIN cloud_provider_driver.integration i ON acu."integrationId" = i.id
          WHERE acu.date >= '${fromDateStr}'::date
            AND acu.date <= '${toDateStr}'::date
            AND acu."integrationId" IS NOT NULL
            AND acu."meterCategory" IS NOT NULL
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY acu."integrationId", acu."meterCategory", acu.date::date, acu."unitOfMeasure", acu."quantity"
        ), normalized AS (
          SELECT
            "integrationId", "serviceName", date,
            CASE WHEN raw_unit IN ('1K','10K','100K','1M') THEN 'Requests' ELSE raw_unit END AS usage_unit,
            CASE raw_unit
              WHEN '1K' THEN raw_quantity * 1000
              WHEN '10K' THEN raw_quantity * 10000
              WHEN '100K' THEN raw_quantity * 100000
              WHEN '1M' THEN raw_quantity * 1000000
              ELSE raw_quantity
            END AS usage_quantity,
            unit_cost
          FROM src
        ), per_day AS (
          SELECT "integrationId", "serviceName", date, usage_unit,
                 SUM(usage_quantity) AS usage_quantity,
                 SUM(unit_cost) AS unit_cost
          FROM normalized
          GROUP BY "integrationId", "serviceName", date, usage_unit
        ), unit_costs AS (
          SELECT "integrationId", "serviceName", usage_unit, SUM(unit_cost) AS total_cost
          FROM per_day
          GROUP BY "integrationId", "serviceName", usage_unit
        ), canonical AS (
          SELECT *, ROW_NUMBER() OVER (
            PARTITION BY "integrationId", "serviceName"
            ORDER BY total_cost DESC NULLS LAST
          ) AS rn
          FROM unit_costs
        ), selected AS (
          SELECT c."integrationId", c."serviceName", d.date, c.usage_unit, d.usage_quantity
          FROM canonical c
          LEFT JOIN per_day d
            ON d."integrationId" = c."integrationId"
           AND d."serviceName" = c."serviceName"
           AND d.usage_unit = c."usage_unit"
          WHERE c.rn = 1
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "usageQuantity" = COALESCE(sel.usage_quantity, 0),
            "usageUnit" = sel.usage_unit,
            "updatedAt" = NOW()
        FROM selected sel
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = sel."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds."integrationId" = sel."integrationId"
          AND cds."serviceName" = sel."serviceName"
          AND cds.date = sel.date
      `
        await this.prisma.$executeRawUnsafe(azureUsageUpdate)

        const gcpUsageUpdate = `
        WITH per_day AS (
          SELECT
            gcu."integrationId",
            gcu."serviceDescription" AS "serviceName",
            gcu."usageStartTime"::date AS date,
            COALESCE(NULLIF(TRIM(gcu."usageUnit"), ''), 'Unknown') AS usage_unit,
            SUM(gcu."usageAmount") AS usage_quantity,
            SUM(gcu.cost) AS unit_cost
          FROM cloud_provider_driver.gcp_cost_and_usage gcu
          JOIN cloud_provider_driver.integration i ON gcu."integrationId" = i.id
          WHERE gcu."usageStartTime" >= '${fromDateStr}'::date
            AND gcu."usageStartTime" <= '${toDateStr}'::date
            AND gcu."integrationId" IS NOT NULL
            AND gcu."serviceDescription" IS NOT NULL
            AND i."isDeleted" = FALSE
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            GROUP BY gcu."integrationId", gcu."serviceDescription", gcu."usageStartTime"::date, usage_unit
        ), unit_costs AS (
          SELECT "integrationId", "serviceName", usage_unit, SUM(unit_cost) AS total_cost
          FROM per_day
          GROUP BY "integrationId", "serviceName", usage_unit
        ), canonical AS (
          SELECT *, ROW_NUMBER() OVER (
            PARTITION BY "integrationId", "serviceName"
            ORDER BY total_cost DESC NULLS LAST
          ) AS rn
          FROM unit_costs
        ), selected AS (
          SELECT c."integrationId", c."serviceName", d.date, c.usage_unit, d.usage_quantity
          FROM canonical c
          LEFT JOIN per_day d
            ON d."integrationId" = c."integrationId"
           AND d."serviceName" = c."serviceName"
           AND d.usage_unit = c.usage_unit
          WHERE c.rn = 1
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "usageQuantity" = COALESCE(sel.usage_quantity, 0),
            "usageUnit" = sel.usage_unit,
            "updatedAt" = NOW()
        FROM selected sel
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = sel."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds."integrationId" = sel."integrationId"
          AND cds."serviceName" = sel."serviceName"
          AND cds.date = sel.date
      `
        await this.prisma.$executeRawUnsafe(gcpUsageUpdate)
      }

      // Step 6: Calculate anomaly metrics (rolling) — cost
      // Requires at least 7 days of history to calculate baseline
      // Severity is calculated based on how much impact cost differs from threshold
      // severityPercent = (impactCost / threshold_usd) * 100
      const anomalyCostQuery = `
        WITH service_costs AS (
          SELECT 
            cds.id, 
            cds."integrationId", 
            cds."serviceName", 
            cds.date,
            COALESCE(cds."actualCostInUsd", 0) AS actual_usd,
            hist.median_usd AS baseline_usd,
            hist.days_count,
            i."orgId",
            GREATEST(COALESCE(att.threshold_usd, 10.0), 10.0) AS threshold_usd,
            COALESCE(att.threshold_percentage, 1.0) AS threshold_percentage
          FROM cloud_provider_driver.cost_daily_by_service cds
          JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId"
          LEFT JOIN cloud_provider_driver.anomaly_threshold_by_tenant att ON att."orgId" = i."orgId"
          CROSS JOIN LATERAL (
            SELECT 
              percentile_cont(0.5) WITHIN GROUP (ORDER BY val) AS median_usd,
              COUNT(*) AS days_count
            FROM (
              SELECT COALESCE(prev."actualCostInUsd", 0) AS val
              FROM cloud_provider_driver.cost_daily_by_service prev
              WHERE prev."integrationId" = cds."integrationId"
                AND prev."serviceName" = cds."serviceName"
                AND prev.date < cds.date
              ORDER BY prev.date DESC
              LIMIT 30
            ) last30
          ) hist
          ${orgId ? `WHERE i."orgId" = ${orgId}` : ''}
        ), calc AS (
          SELECT 
            service_costs.id,
            service_costs."integrationId",
            service_costs."orgId",
            CASE 
              WHEN days_count >= 7 THEN ROUND(baseline_usd::numeric, 2)
              ELSE 0
            END AS avg_usd,
            CASE 
              WHEN days_count >= 7 THEN ROUND((actual_usd - baseline_usd)::numeric, 2)
              ELSE ROUND(actual_usd::numeric, 2)
            END AS imp_cost,
            CASE 
              WHEN days_count >= 7 AND baseline_usd > 0 
              THEN ROUND((((actual_usd - baseline_usd) / baseline_usd) * 100)::numeric, 2)
              ELSE NULL 
            END AS imp_pct,
            -- Calculate severity percent: (impactCost / threshold_usd) * 100
            CASE 
              WHEN days_count >= 7 AND threshold_usd > 0
              THEN ROUND((((actual_usd - baseline_usd) / threshold_usd) * 100)::numeric, 2)
              ELSE NULL
            END AS severity_percent,
            CASE
              WHEN days_count < 7 THEN 'Low'
              WHEN baseline_usd IS NULL OR baseline_usd = 0 THEN 'Low'
              WHEN threshold_usd IS NULL OR threshold_usd = 0 THEN 'Low'
              -- Calculate severityPercent: ABS(ABS(impactCost) - threshold) / threshold * 100
              -- Example: impactCost=$120, threshold=$100 -> ABS(ABS(120)-100)/100*100 = 20/100*100 = 20%
              -- Example: impactCost=-$120, threshold=$100 -> ABS(ABS(-120)-100)/100*100 = ABS(120-100)/100*100 = 20%
              WHEN (ABS(ABS(actual_usd - baseline_usd) - threshold_usd) / threshold_usd * 100) >= 50 THEN 'High'
              WHEN (ABS(ABS(actual_usd - baseline_usd) - threshold_usd) / threshold_usd * 100) >= 25 THEN 'Medium'
              ELSE 'Low'
            END AS sev
          FROM service_costs
          WHERE service_costs.actual_usd IS NOT NULL AND service_costs.baseline_usd IS NOT NULL AND (service_costs.actual_usd - service_costs.baseline_usd) IS NOT NULL
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "averageInUsd" = calc.avg_usd,
            "impactCost" = calc.imp_cost,
            "impactPercent" = calc.imp_pct,
            "severity" = calc.sev
        FROM calc
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = calc."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds.id = calc.id
          AND cds.date >= '${fromDateStr}'::date
          AND cds.date <= '${toDateStr}'::date
      `
      await this.prisma.$executeRawUnsafe(anomalyCostQuery)

      // Step 6.1: Backfill metrics for truly new services with no historical records.
      // For such rows, treat baseline as 0 so they can be considered in anomaly flagging.
      const newServiceMetricsQuery = `
        WITH new_services AS (
          SELECT
            cds.id,
            cds."actualCostInUsd" AS actual_usd
          FROM cloud_provider_driver.cost_daily_by_service cds
          JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId"
          WHERE cds.date >= '${fromDateStr}'::date
            AND cds.date <= '${toDateStr}'::date
            ${orgId ? `AND i."orgId" = ${orgId}` : ''}
            AND COALESCE(cds."actualCostInUsd", 0) > 0
            AND cds."impactCost" IS NULL
            AND NOT EXISTS (
              SELECT 1
              FROM cloud_provider_driver.cost_daily_by_service prev
              WHERE prev."integrationId" = cds."integrationId"
                AND lower(prev."serviceName") = lower(cds."serviceName")
                AND prev.date < cds.date
                AND COALESCE(prev."actualCostInUsd", 0) > 0
            )
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "averageInUsd" = 0,
            "impactCost" = ns.actual_usd,
            "impactPercent" = NULL,
            "severity" = COALESCE(cds."severity", 'Low')
        FROM new_services ns
        WHERE cds.id = ns.id
      `
      await this.prisma.$executeRawUnsafe(newServiceMetricsQuery)

      // Step 7: Calculate usage metrics (rolling)
      // Requires at least 7 days of history to calculate baseline
      const usageMetricsQuery = `
        WITH usage_series AS (
          SELECT cds.id, cds."integrationId", cds."serviceName", cds.date,
                 COALESCE(cds."usageQuantity", 0) AS usage_qty,
                 AVG(COALESCE(cds."usageQuantity", 0)) OVER (
                   PARTITION BY cds."integrationId", cds."serviceName"
                   ORDER BY cds.date
                   ROWS BETWEEN 30 PRECEDING AND 1 PRECEDING
                 ) AS baseline_usage,
                 COUNT(*) OVER (
                   PARTITION BY cds."integrationId", cds."serviceName"
                   ORDER BY cds.date
                   ROWS BETWEEN 30 PRECEDING AND 1 PRECEDING
                 ) AS days_count
          FROM cloud_provider_driver.cost_daily_by_service cds
          ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId" AND i."orgId" = ${orgId}` : ''}
        ), metrics AS (
          SELECT usage_series.id,
            usage_series."integrationId",
                 CASE 
                   WHEN usage_series.days_count >= 7 THEN ROUND(usage_series.baseline_usage::numeric, 6)
                   ELSE 0
                 END AS avg_usage,
                 CASE 
                   WHEN usage_series.days_count >= 7 THEN ROUND((usage_series.usage_qty - usage_series.baseline_usage)::numeric, 6)
                   ELSE 0
                 END AS impact_usage,
                 CASE 
                   WHEN usage_series.days_count >= 7 AND usage_series.baseline_usage > 0 
                   THEN ROUND((((usage_series.usage_qty - usage_series.baseline_usage) / usage_series.baseline_usage) * 100)::numeric, 2)
                   ELSE NULL 
                 END AS impact_pct
          FROM usage_series
          WHERE usage_series.baseline_usage IS NOT NULL
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "averageUsage" = metrics.avg_usage,
            "usageImpact" = metrics.impact_usage,
            "usageImpactPercent" = metrics.impact_pct,
            "updatedAt" = NOW()
        FROM metrics
        ${orgId ? `JOIN cloud_provider_driver.integration i ON i.id = metrics."integrationId" AND i."orgId" = ${orgId}` : ''}
        WHERE cds.id = metrics.id
          AND cds.date >= '${fromDateStr}'::date
          AND cds.date <= '${toDateStr}'::date
      `
      await this.prisma.$executeRawUnsafe(usageMetricsQuery)

      // Step 7.5: Build service-level aggregates and top contributors using predictions + control limits
      this.logger.log('(v2) Building service-level aggregates (predicted baseline + control limits)...')
      const orgFilterRaw = orgId ? `AND i."orgId" = ${orgId}` : ''
      const orgFilterRawPred = orgId ? `AND org_id = ${orgId}` : ''

      // Clear existing aggregates in the window
      await this.prisma.$executeRawUnsafe(`
        DELETE FROM cloud_provider_driver.cost_daily_service_agg
        WHERE date >= '${fromDateStr}'::date AND date <= '${toDateStr}'::date
        ${orgId ? `AND "orgId" = ${orgId}` : ''}
      `)

      // Compute aggregates, contributions, and top-10 ranking per org/day
      const insertedAgg = await this.prisma.$executeRawUnsafe(`
        WITH svc_actual AS (
          SELECT
            i."orgId",
            LOWER(TRIM(cds."serviceName")) AS service_name,
            MIN(i.provider) AS provider,
            cds.date::date AS day,
            SUM(COALESCE(cds."actualCostInUsd", 0)) AS actual_usd,
            SUM(COALESCE(cds."averageInUsd", 0)) AS average_usd,
            COUNT(DISTINCT cds."integrationId") AS integration_count
          FROM cloud_provider_driver.cost_daily_by_service cds
          JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId"
          WHERE cds.date >= '${fromDateStr}'::date
            AND cds.date <= '${toDateStr}'::date
            AND cds."impactCost" IS NOT NULL
            ${orgFilterRaw}
          GROUP BY i."orgId", service_name, day
        ), pred_raw AS (
          SELECT
            org_id,
            LOWER(TRIM(service_name)) AS service_name,
            date::date AS day,
            COALESCE(predicted_cost::float, 0) AS predicted_usd,
            "lowerControlLimit" AS lower_control_limit,
            "upperControlLimit" AS upper_control_limit,
            updatedat,
            createdat
          FROM cloud_provider_driver.cost_daily_pred_by_service
          WHERE date >= '${fromDateStr}'::date
            AND date <= '${toDateStr}'::date
            ${orgFilterRawPred}
        ), pred AS (
          SELECT DISTINCT ON (org_id, service_name, day)
            org_id,
            service_name,
            day,
            predicted_usd,
            lower_control_limit,
            upper_control_limit
          FROM pred_raw
          ORDER BY org_id, service_name, day, updatedat DESC NULLS LAST, createdat DESC NULLS LAST
        ), joined AS (
          SELECT
            sa."orgId",
            sa.service_name,
            sa.provider,
            sa.day,
            sa.actual_usd,
            sa.average_usd,
            sa.integration_count,
            p.predicted_usd,
            p.lower_control_limit,
            p.upper_control_limit
          FROM svc_actual sa
          LEFT JOIN pred p
            ON p.org_id = sa."orgId"
           AND p.service_name = sa.service_name
           AND p.day = sa.day
        ), with_gate AS (
          SELECT *,
            CASE 
              WHEN predicted_usd IS NOT NULL
                AND lower_control_limit IS NOT NULL
                AND upper_control_limit IS NOT NULL
                THEN (
                  actual_usd < lower_control_limit OR actual_usd > upper_control_limit
                )
              WHEN average_usd IS NULL THEN false
              WHEN ABS(average_usd) < 0.01 THEN ABS(actual_usd) >= 25
              ELSE ABS((actual_usd - average_usd) / NULLIF(ABS(average_usd), 0)) >= 0.15
            END AS out_of_bounds
          FROM joined
        ), tenant AS (
          SELECT
            "orgId",
            date::date AS day,
            ("actualCostInUsd" - "averageInUsd") AS tenant_impact,
            "anomalyType" AS anomaly_type
          FROM cloud_provider_driver.cost_daily_by_tenant
          WHERE date >= '${fromDateStr}'::date
            AND date <= '${toDateStr}'::date
            ${orgId ? `AND "orgId" = ${orgId}` : ''}
            AND "isAnomaly" = true
        ), eligible AS (
          SELECT
            w."orgId",
            w.service_name,
            w.provider,
            w.day,
            w.actual_usd,
            w.average_usd,
            w.integration_count,
            w.predicted_usd,
            w.lower_control_limit,
            w.upper_control_limit,
            t.tenant_impact,
            t.anomaly_type,
            (w.actual_usd - COALESCE(w.average_usd, 0)) AS impact_cost,
            CASE 
              WHEN w.average_usd IS NULL OR ABS(w.average_usd) < 0.01 THEN NULL
              ELSE ((w.actual_usd - w.average_usd) / NULLIF(w.average_usd, 0.01)) * 100
            END AS impact_percent
          FROM with_gate w
          JOIN tenant t ON t."orgId" = w."orgId" AND t.day = w.day
          WHERE w.out_of_bounds = true
        ), filtered AS (
          SELECT *,
            CASE 
              WHEN tenant_impact IS NULL THEN NULL
              WHEN ABS(tenant_impact) < 0.01 THEN NULL
              WHEN impact_cost * tenant_impact <= 0 THEN NULL
              ELSE impact_cost / tenant_impact
            END AS contribution_pct
            , CASE
                WHEN impact_cost IS NULL OR tenant_impact IS NULL THEN NULL
                WHEN impact_cost * tenant_impact <= 0 THEN NULL
                WHEN ABS(impact_cost / tenant_impact) > 0.10 THEN 'High'
                WHEN ABS(impact_cost / tenant_impact) >= 0.05 THEN 'Medium'
                ELSE 'Low'
              END AS severity_bucket
          FROM eligible
        ), ranked AS (
          SELECT *,
            ROW_NUMBER() OVER (PARTITION BY "orgId", day ORDER BY ABS(contribution_pct) DESC NULLS LAST) AS rn
          FROM filtered
        ), ranked_top_dedup AS (
          SELECT DISTINCT ON ("orgId", service_name, day)
            *
          FROM ranked
          WHERE rn <= 10
            AND contribution_pct IS NOT NULL
          ORDER BY "orgId", service_name, day, ABS(contribution_pct) DESC NULLS LAST, rn ASC
        )
        INSERT INTO cloud_provider_driver.cost_daily_service_agg (
          "orgId", "serviceName", provider, date,
          "actualCostInUsd", "averageCostInUsd", "predictedCostInUsd",
          "lowerControlLimit", "upperControlLimit",
          "impactCost", "impactPercent", "tenantImpactCost",
          "contributionPct", "contributionRank", "isTopContributor",
          "isAnomaly", "anomalyType", "integrationCount",
          "severity", "createdAt", "updatedAt"
        )
        SELECT
          r."orgId",
          r.service_name,
          r.provider,
          r.day,
          r.actual_usd,
          r.average_usd,
          r.predicted_usd,
          r.lower_control_limit,
          r.upper_control_limit,
          r.impact_cost,
          r.impact_percent,
          r.tenant_impact,
          r.contribution_pct,
          CASE WHEN r.rn <= 10 THEN r.rn ELSE NULL END,
          CASE WHEN r.rn <= 10 THEN true ELSE false END,
          CASE WHEN r.rn <= 10 THEN true ELSE false END,
          CASE 
            WHEN r.impact_cost > 0 THEN 'positive'::cloud_provider_driver."AnomalyType"
            WHEN r.impact_cost < 0 THEN 'negative'::cloud_provider_driver."AnomalyType"
            ELSE NULL
          END,
          r.integration_count,
          r.severity_bucket,
          NOW(),
          NOW()
        FROM ranked_top_dedup r
      `)
      this.logger.log(`(v2) Inserted aggregates into cost_daily_service_agg: ${insertedAgg}`)

      // Reset and re-flag integration-level anomalies based on top contributors
      const resetCdbs = await this.prisma.$executeRawUnsafe(`
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "isAnomaly" = false,
            "anomalyType" = NULL
        FROM cloud_provider_driver.integration i
        WHERE i.id = cds."integrationId"
          AND cds.date >= '${fromDateStr}'::date
          AND cds.date <= '${toDateStr}'::date
          ${orgFilterRaw}
      `)
      this.logger.log(`(v2) Reset service-level anomaly flags: ${resetCdbs}`)

      const flaggedCdbs = await this.prisma.$executeRawUnsafe(`
        WITH candidate_rows AS (
          SELECT
            cds.id,
            i."orgId" AS org_id,
            cds.date::date AS day,
            lower(cds."serviceName") AS service_name,
            COALESCE(NULLIF(lower(trim(cds.identity)), ''), CONCAT('integration:', cds."integrationId"::text)) AS identity_key,
            cds."impactCost" AS impact_cost,
            agg."impactCost" AS agg_impact_cost,
            ROW_NUMBER() OVER (
              PARTITION BY i."orgId", cds.date::date, lower(cds."serviceName"),
                           COALESCE(NULLIF(lower(trim(cds.identity)), ''), CONCAT('integration:', cds."integrationId"::text))
              ORDER BY
                CASE WHEN agg."impactCost" > 0 THEN cds."impactCost" END DESC NULLS LAST,
                CASE WHEN agg."impactCost" < 0 THEN cds."impactCost" END ASC NULLS LAST,
                ABS(cds."impactCost") DESC NULLS LAST,
                cds.id ASC
            ) AS row_per_identity
          FROM cloud_provider_driver.cost_daily_by_service cds
          JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId"
          JOIN cloud_provider_driver.cost_daily_service_agg agg
            ON agg."orgId" = i."orgId"
           AND agg."isTopContributor" = true
           AND agg.date = cds.date::date
           AND lower(agg."serviceName") = lower(cds."serviceName")
          WHERE cds.date >= '${fromDateStr}'::date
            AND cds.date <= '${toDateStr}'::date
            ${orgFilterRaw}
            AND cds."impactCost" IS NOT NULL
            AND (
              (agg."impactCost" > 0 AND cds."impactCost" > 0) OR
              (agg."impactCost" < 0 AND cds."impactCost" < 0)
            )
        ), top_identities AS (
          SELECT
            cr.*,
            ROW_NUMBER() OVER (
              PARTITION BY cr.org_id, cr.day, cr.service_name
              ORDER BY
                CASE WHEN cr.agg_impact_cost > 0 THEN cr.impact_cost END DESC NULLS LAST,
                CASE WHEN cr.agg_impact_cost < 0 THEN cr.impact_cost END ASC NULLS LAST,
                ABS(cr.impact_cost) DESC NULLS LAST,
                cr.id ASC
            ) AS identity_rank
          FROM candidate_rows cr
          WHERE cr.row_per_identity = 1
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "isAnomaly" = true,
            "anomalyType" = CASE
              WHEN ti.agg_impact_cost > 0 THEN 'positive'::cloud_provider_driver."AnomalyType"
              WHEN ti.agg_impact_cost < 0 THEN 'negative'::cloud_provider_driver."AnomalyType"
              ELSE NULL
            END
        FROM top_identities ti
        WHERE cds.id = ti.id
          AND ti.identity_rank <= 10
      `)
      this.logger.log(`(v2) Flagged integration-level anomalies from top contributors: ${flaggedCdbs}`)

      // Step 8.1: Fallback flag for new services on tenant-anomaly days.
      const flaggedNewServices = await this.prisma.$executeRawUnsafe(`
        WITH new_service_candidates AS (
          SELECT cds.id
          FROM cloud_provider_driver.cost_daily_by_service cds
          JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId"
          JOIN cloud_provider_driver.cost_daily_by_tenant t
            ON t."orgId" = i."orgId"
           AND t.date::date = cds.date::date
           AND t."isAnomaly" = true
          WHERE cds.date >= '${fromDateStr}'::date
            AND cds.date <= '${toDateStr}'::date
            ${orgFilterRaw}
            AND COALESCE(cds."actualCostInUsd", 0) > 0
            AND COALESCE(cds."impactCost", 0) > 0
            AND COALESCE(cds."averageInUsd", 0) = 0
            AND NOT EXISTS (
              SELECT 1
              FROM cloud_provider_driver.cost_daily_by_service prev
              WHERE prev."integrationId" = cds."integrationId"
                AND lower(prev."serviceName") = lower(cds."serviceName")
                AND prev.date < cds.date
                AND COALESCE(prev."actualCostInUsd", 0) > 0
            )
        )
        UPDATE cloud_provider_driver.cost_daily_by_service cds
        SET "isAnomaly" = true,
            "anomalyType" = 'positive'::cloud_provider_driver."AnomalyType"
        FROM new_service_candidates nsc
        WHERE cds.id = nsc.id
      `)
      this.logger.log(`(v2) Flagged new-service fallback anomalies: ${flaggedNewServices}`)

      // Backfill aggregate rows for anomaly services that were flagged by fallback logic
      // (or any anomaly service missing in aggregate table for this window).
      const insertedFallbackAgg = await this.prisma.$executeRawUnsafe(`
        WITH tenant AS (
          SELECT
            "orgId",
            date::date AS day,
            ("actualCostInUsd" - "averageInUsd") AS tenant_impact
          FROM cloud_provider_driver.cost_daily_by_tenant
          WHERE date >= '${fromDateStr}'::date
            AND date <= '${toDateStr}'::date
            ${orgId ? `AND "orgId" = ${orgId}` : ''}
            AND "isAnomaly" = true
        ), anomaly_services AS (
          SELECT
            i."orgId" AS org_id,
            LOWER(TRIM(cds."serviceName")) AS service_name,
            MIN(i.provider) AS provider,
            cds.date::date AS day,
            SUM(COALESCE(cds."actualCostInUsd", 0)) AS actual_usd,
            SUM(COALESCE(cds."averageInUsd", 0)) AS average_usd,
            SUM(COALESCE(cds."impactCost", 0)) AS impact_cost,
            CASE
              WHEN SUM(COALESCE(cds."averageInUsd", 0)) > 0
              THEN ((SUM(COALESCE(cds."actualCostInUsd", 0)) - SUM(COALESCE(cds."averageInUsd", 0))) / NULLIF(SUM(COALESCE(cds."averageInUsd", 0)), 0)) * 100
              ELSE NULL
            END AS impact_percent,
            COUNT(DISTINCT cds."integrationId") AS integration_count
          FROM cloud_provider_driver.cost_daily_by_service cds
          JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId"
          WHERE cds.date >= '${fromDateStr}'::date
            AND cds.date <= '${toDateStr}'::date
            ${orgFilterRaw}
            AND cds."isAnomaly" = true
          GROUP BY i."orgId", LOWER(TRIM(cds."serviceName")), cds.date::date
        ), with_contribution AS (
          SELECT
            a.*,
            t.tenant_impact,
            CASE
              WHEN t.tenant_impact IS NULL THEN NULL
              WHEN ABS(t.tenant_impact) < 0.01 THEN NULL
              WHEN a.impact_cost * t.tenant_impact <= 0 THEN NULL
              ELSE a.impact_cost / t.tenant_impact
            END AS contribution_pct
          FROM anomaly_services a
          LEFT JOIN tenant t
            ON t."orgId" = a.org_id
           AND t.day = a.day
        ), ranked AS (
          SELECT
            wc.*,
            ROW_NUMBER() OVER (
              PARTITION BY wc.org_id, wc.day
              ORDER BY ABS(COALESCE(wc.contribution_pct, 0)) DESC NULLS LAST, ABS(wc.impact_cost) DESC NULLS LAST, wc.service_name ASC
            ) AS rn
          FROM with_contribution wc
        ), missing AS (
          SELECT r.*
          FROM ranked r
          LEFT JOIN cloud_provider_driver.cost_daily_service_agg agg
            ON agg."orgId" = r.org_id
           AND agg.date::date = r.day
           AND LOWER(TRIM(agg."serviceName")) = r.service_name
          WHERE agg.id IS NULL
        )
        INSERT INTO cloud_provider_driver.cost_daily_service_agg (
          "orgId", "serviceName", provider, date,
          "actualCostInUsd", "averageCostInUsd", "predictedCostInUsd",
          "lowerControlLimit", "upperControlLimit",
          "impactCost", "impactPercent", "tenantImpactCost",
          "contributionPct", "contributionRank", "isTopContributor",
          "isAnomaly", "anomalyType", "integrationCount",
          "severity", "createdAt", "updatedAt"
        )
        SELECT
          m.org_id,
          m.service_name,
          m.provider,
          m.day,
          m.actual_usd,
          m.average_usd,
          NULL,
          NULL,
          NULL,
          m.impact_cost,
          m.impact_percent,
          m.tenant_impact,
          m.contribution_pct,
          CASE WHEN m.rn <= 10 THEN m.rn ELSE NULL END,
          CASE WHEN m.rn <= 10 THEN true ELSE false END,
          true,
          CASE
            WHEN m.impact_cost > 0 THEN 'positive'::cloud_provider_driver."AnomalyType"
            WHEN m.impact_cost < 0 THEN 'negative'::cloud_provider_driver."AnomalyType"
            ELSE NULL
          END,
          m.integration_count,
          CASE
            WHEN m.contribution_pct IS NULL THEN 'Low'
            WHEN ABS(m.contribution_pct) > 0.10 THEN 'High'
            WHEN ABS(m.contribution_pct) >= 0.05 THEN 'Medium'
            ELSE 'Low'
          END,
          NOW(),
          NOW()
        FROM missing m
      `)
      this.logger.log(`(v2) Inserted fallback aggregates into cost_daily_service_agg: ${insertedFallbackAgg}`)

      const genAiSummary = orgId
        ? await this.enrichMissingInsightsForOrg(orgId, fromDate, toDate, days)
        : await this.enrichMissingInsights(days, fromDate, toDate)
      // Step 9: Summary by provider (optional logging)
      const summary: any[] = await this.prisma.$queryRawUnsafe(`
        SELECT 
          i.provider,
          COUNT(*) as total_records,
          COUNT(DISTINCT i."orgId") as orgs,
          COUNT(DISTINCT cds."serviceName") as services,
          SUM(cds."actualCostInUsd") as total_cost_usd,
          COUNT(CASE WHEN cds."impactCost" IS NOT NULL THEN 1 END) as with_calcs,
          COUNT(CASE WHEN cds."severity" = 'High' THEN 1 END) as high_severity,
          COUNT(CASE WHEN cds."severity" = 'Medium' THEN 1 END) as medium_severity,
          COUNT(CASE WHEN cds."severity" = 'Low' THEN 1 END) as low_severity,
          COUNT(CASE WHEN cds."isAnomaly" = true THEN 1 END) as actual_anomalies
        FROM cloud_provider_driver.cost_daily_by_service cds
        JOIN cloud_provider_driver.integration i ON i.id = cds."integrationId"
        WHERE cds.date >= '${fromDateStr}'::date AND cds.date <= '${toDateStr}'::date
          ${orgId ? `AND i."orgId" = ${orgId}` : ''}
        GROUP BY i.provider
        ORDER BY total_cost_usd DESC
      `)
      this.logger.log(`(v2) Summary by provider: ${JSON.stringify(summary)}`)
      this.logger.log('(v2) Service-level workflow finished successfully')
      return { ok: true, days, summary, genAi: genAiSummary }
    } catch (e) {
      this.logger.error(e)
      throw e
    }
  }

  private shouldUseClickhouseCur(orgId?: number): boolean {
    const source = (process.env.CUR_SOURCE || 'clickhouse').toLowerCase()
    if (source === 'postgres') {
      return false
    }
    if (!orgId || !Number.isFinite(orgId)) {
      this.logger.warn(
        'ClickHouse CUR requires orgId; falling back to Postgres for service-level usage sync.',
      )
      return false
    }
    return true
  }

  private getClickhouseTableName(orgId: number, suffix: string): string {
    const normalizedOrgId = Number(orgId)
    if (!Number.isFinite(normalizedOrgId)) {
      throw new BadRequestException('Invalid orgId for ClickHouse query')
    }
    return `${normalizedOrgId}_${suffix}`
  }

  private escapeClickhouseLiteral(value: string): string {
    return value.replace(/'/g, "''")
  }

  private async clickhouseTableExists(
    database: string,
    table: string,
  ): Promise<boolean> {
    const cacheKey = `${database}.${table}`
    if (this.clickhouseTableExistsCache.has(cacheKey)) {
      return this.clickhouseTableExistsCache.get(cacheKey) as boolean
    }
    const query = `
      SELECT 1 AS exists
      FROM system.tables
      WHERE database = '${this.escapeClickhouseLiteral(database)}'
        AND name = '${this.escapeClickhouseLiteral(table)}'
      LIMIT 1
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      exists: number
    }>
    const exists = rows.length > 0
    this.clickhouseTableExistsCache.set(cacheKey, exists)
    return exists
  }

  private async getClickhouseTableColumns(
    database: string,
    table: string,
  ): Promise<Set<string>> {
    const cacheKey = `${database}.${table}`
    if (this.clickhouseTableColumnsCache.has(cacheKey)) {
      return this.clickhouseTableColumnsCache.get(cacheKey) as Set<string>
    }
    const query = `
      SELECT name
      FROM system.columns
      WHERE database = '${this.escapeClickhouseLiteral(database)}'
        AND table = '${this.escapeClickhouseLiteral(table)}'
    `
    const rows = (await this.clickhouseService.query(query)) as Array<{
      name: string
    }>
    const names = new Set(rows.map((row) => row.name))
    this.clickhouseTableColumnsCache.set(cacheKey, names)
    return names
  }

  private pickFirstExistingColumn(
    columns: Set<string>,
    candidates: string[],
  ): string | null {
    for (const candidate of candidates) {
      if (columns.has(candidate)) {
        return candidate
      }
    }
    return null
  }

  private normalizeIdentity(value: unknown): string | null {
    if (value === null || value === undefined) {
      return null
    }
    const text = String(value).trim()
    if (!text) {
      return null
    }
    return text.toLowerCase()
  }

  private toNumberOrNull(value: unknown): number | null {
    if (value === null || value === undefined) {
      return null
    }
    const num = Number(value)
    return Number.isFinite(num) ? num : null
  }

  private toPgFloatLiteral(value: unknown): Prisma.Sql {
    const num = this.toNumberOrNull(value)
    if (num === null) {
      return Prisma.sql`NULL`
    }
    return Prisma.raw(Number(num).toString())
  }

  private sumNumberOrNull(a: unknown, b: unknown): number | null {
    const aNum = this.toNumberOrNull(a)
    const bNum = this.toNumberOrNull(b)
    if (aNum === null && bNum === null) {
      return null
    }
    return (aNum ?? 0) + (bNum ?? 0)
  }

  private mergeCostDailyByServiceRows(
    existing: {
      orgId: number
      provider: string
      identity: string
      identityName?: string | null
      integrationId?: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    },
    incoming: {
      orgId: number
      provider: string
      identity: string
      identityName?: string | null
      integrationId?: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    },
  ): void {
    existing.actualCost = this.sumNumberOrNull(existing.actualCost, incoming.actualCost)
    existing.actualCostInUsd = this.sumNumberOrNull(existing.actualCostInUsd, incoming.actualCostInUsd)
    existing.usageQuantity = this.sumNumberOrNull(existing.usageQuantity, incoming.usageQuantity)

    if (!existing.currencyUnit && incoming.currencyUnit) existing.currencyUnit = incoming.currencyUnit
    if (!existing.usageUnit && incoming.usageUnit) existing.usageUnit = incoming.usageUnit
    if (!existing.identityName && incoming.identityName) existing.identityName = incoming.identityName
  }

  private dedupeCostDailyByServiceRows<T extends {
    orgId: number
    provider: string
    identity: string
    integrationId?: number | null
    serviceName: string
    date: Date
  }>(rows: T[]): T[] {
    if (rows.length <= 1) {
      return rows
    }
    const map = new Map<string, T>()
    let duplicates = 0
    for (const row of rows) {
      const dateKey =
        row.date instanceof Date && Number.isFinite(row.date.valueOf())
          ? row.date.toISOString().slice(0, 10)
          : String(row.date)
      const key =
        row.integrationId != null
          ? `i|${row.integrationId}|${row.serviceName}|${dateKey}`
          : `x|${row.orgId}|${row.provider}|${row.identity}|${row.serviceName}|${dateKey}`
      const existing = map.get(key)
      if (!existing) {
        map.set(key, row)
        continue
      }
      duplicates += 1
      this.mergeCostDailyByServiceRows(existing as any, row as any)
    }
    if (duplicates > 0) {
      this.logger.warn(
        `(v2) Detected ${duplicates} duplicate service-level rows within the same batch; merged by key before insert.`,
      )
    }
    return Array.from(map.values())
  }

  private async getIntegrationIdentityMaps(orgId: number): Promise<IntegrationIdentityMaps> {
    const integrations = await this.prisma.integration.findMany({
      where: {
        orgId,
        isDeleted: false,
        provider: {
          in: ['AWS', 'AZURE', 'GCP', 'ORACLE', 'TCC', 'HUAWEI', 'HUAWEI_EU'],
        },
      },
      select: {
        id: true,
        provider: true,
        cloudIdentity: true,
        name: true,
      },
    })

    const aws = new Map<string, IntegrationIdentityInfo>()
    const azure = new Map<string, IntegrationIdentityInfo>()
    const gcp = new Map<string, IntegrationIdentityInfo>()
    const oci = new Map<string, IntegrationIdentityInfo>()
    const tencent = new Map<string, IntegrationIdentityInfo>()
    const huawei = new Map<string, IntegrationIdentityInfo>()

    for (const integration of integrations) {
      const identity = this.normalizeIdentity(integration.cloudIdentity)
      if (!identity) {
        continue
      }
      const info: IntegrationIdentityInfo = {
        id: integration.id,
        name: integration.name || identity,
        provider: integration.provider,
      }
      switch (integration.provider) {
        case 'AWS':
          aws.set(identity, info)
          break
        case 'AZURE':
          azure.set(identity, info)
          break
        case 'GCP':
          gcp.set(identity, info)
          break
        case 'ORACLE':
          oci.set(identity, info)
          break
        case 'TCC':
          tencent.set(identity, info)
          break
        case 'HUAWEI':
        case 'HUAWEI_EU':
          huawei.set(identity, info)
          break
        default:
          break
      }
    }

    return { aws, azure, gcp, oci, tencent, huawei }
  }

  private parseClickhouseDate(dateValue: string | Date): Date {
    if (dateValue instanceof Date) {
      return dateValue
    }
    const value = String(dateValue)
    if (!value) {
      return new Date(0)
    }
    return new Date(`${value}T00:00:00.000Z`)
  }

  private async upsertCostDailyByServiceRows(rows: Array<{
    orgId: number
    provider: string
    identity: string
    identityName?: string | null
    integrationId?: number | null
    serviceName: string
    date: Date
    actualCost: number | null
    actualCostInUsd: number | null
    currencyUnit: string | null
    usageQuantity: number | null
    usageUnit: string | null
  }>): Promise<number> {
    if (!rows.length) {
      return 0
    }
    rows = this.dedupeCostDailyByServiceRows(rows)
    const chunkSize = 500
    let affected = 0

    const withIntegration = rows.filter((row) => row.integrationId != null)
    const withoutIntegration = rows.filter((row) => row.integrationId == null)

    const upsertByIntegration = async (batch: typeof rows) => {
      for (let i = 0; i < batch.length; i += chunkSize) {
        const chunk = batch.slice(i, i + chunkSize)
        const values = chunk.map((row) => {
          const actualCost = this.toPgFloatLiteral(row.actualCost)
          const actualCostInUsd = this.toPgFloatLiteral(row.actualCostInUsd)
          const usageQuantity = this.toPgFloatLiteral(row.usageQuantity)
          return Prisma.sql`
            (
              ${row.orgId},
              ${Prisma.sql`${row.provider}::"CloudProvider"`},
              ${row.identity},
              ${row.identityName ?? null},
              ${row.integrationId},
              ${row.serviceName},
              ${row.date},
              ${actualCost}::double precision,
              ${actualCostInUsd}::double precision,
              ${row.currencyUnit},
              ${usageQuantity}::double precision,
              ${row.usageUnit}
            )
          `
        })

        const result = await this.prisma.$executeRaw(
          Prisma.sql`
            INSERT INTO cloud_provider_driver.cost_daily_by_service (
              "orgId",
              provider,
              identity,
              "identityName",
              "integrationId",
              "serviceName",
              date,
              "actualCost",
              "actualCostInUsd",
              "currencyUnit",
              "usageQuantity",
              "usageUnit"
            )
            VALUES ${Prisma.join(values)}
            ON CONFLICT ("integrationId", "serviceName", date)
            DO UPDATE SET
              "orgId" = EXCLUDED."orgId",
              provider = EXCLUDED.provider,
              identity = EXCLUDED.identity,
              "identityName" = EXCLUDED."identityName",
              "actualCost" = EXCLUDED."actualCost",
              "actualCostInUsd" = EXCLUDED."actualCostInUsd",
              "currencyUnit" = EXCLUDED."currencyUnit",
              "usageQuantity" = EXCLUDED."usageQuantity",
              "usageUnit" = EXCLUDED."usageUnit",
              "updatedAt" = NOW()
          `,
        )
        affected += Number(result)
      }
    }

    const upsertByIdentity = async (batch: typeof rows) => {
      for (let i = 0; i < batch.length; i += chunkSize) {
        const chunk = batch.slice(i, i + chunkSize)
        const values = chunk.map((row) => {
          const actualCost = this.toPgFloatLiteral(row.actualCost)
          const actualCostInUsd = this.toPgFloatLiteral(row.actualCostInUsd)
          const usageQuantity = this.toPgFloatLiteral(row.usageQuantity)
          return Prisma.sql`
            (
              ${row.orgId},
              ${Prisma.sql`${row.provider}::"CloudProvider"`},
              ${row.identity},
              ${row.identityName ?? null},
              ${row.integrationId ?? null},
              ${row.serviceName},
              ${row.date},
              ${actualCost}::double precision,
              ${actualCostInUsd}::double precision,
              ${row.currencyUnit},
              ${usageQuantity}::double precision,
              ${row.usageUnit}
            )
          `
        })

        const result = await this.prisma.$executeRaw(
          Prisma.sql`
            INSERT INTO cloud_provider_driver.cost_daily_by_service (
              "orgId",
              provider,
              identity,
              "identityName",
              "integrationId",
              "serviceName",
              date,
              "actualCost",
              "actualCostInUsd",
              "currencyUnit",
              "usageQuantity",
              "usageUnit"
            )
            VALUES ${Prisma.join(values)}
            ON CONFLICT ("orgId", provider, identity, "serviceName", date)
            DO UPDATE SET
              "actualCost" = EXCLUDED."actualCost",
              "actualCostInUsd" = EXCLUDED."actualCostInUsd",
              "currencyUnit" = EXCLUDED."currencyUnit",
              "usageQuantity" = EXCLUDED."usageQuantity",
              "usageUnit" = EXCLUDED."usageUnit",
              "identityName" = EXCLUDED."identityName",
              "updatedAt" = NOW()
          `,
        )
        affected += Number(result)
      }
    }

    if (withIntegration.length) {
      await upsertByIntegration(withIntegration)
    }
    if (withoutIntegration.length) {
      await upsertByIdentity(withoutIntegration)
    }

    return affected
  }

  private async getExchangeRateMap(
    fromDateStr: string,
    toDateStr: string,
    currencyCodes: string[],
  ): Promise<Map<string, number>> {
    const codes = Array.from(
      new Set(
        currencyCodes
          .map((code) => (code ? String(code).trim() : ''))
          .filter((code) => code && code.toUpperCase() !== 'USD'),
      ),
    )
    if (!codes.length) {
      return new Map()
    }
    const fromDate = new Date(`${fromDateStr}T00:00:00.000Z`)
    const toDate = new Date(`${toDateStr}T00:00:00.000Z`)
    const rangeRows = (await this.prisma.$queryRaw<
      Array<{ currency_code: string; day_key: string; exchange_rate: number }>
    >(Prisma.sql`
      SELECT currency_code, to_char(date::date, 'YYYY-MM-DD') AS day_key, exchange_rate
      FROM bill_ops.exchange_rate
      WHERE date >= ${fromDate}
        AND date <= ${toDate}
        AND currency_code IN (${Prisma.join(codes)})
      ORDER BY currency_code, date
    `)) as Array<{
      currency_code: string
      day_key: string
      exchange_rate: number
    }>

    const seedRows = (await this.prisma.$queryRaw<
      Array<{ currency_code: string; day_key: string; exchange_rate: number }>
    >(Prisma.sql`
      SELECT DISTINCT ON (currency_code)
        currency_code,
        to_char(date::date, 'YYYY-MM-DD') AS day_key,
        exchange_rate
      FROM bill_ops.exchange_rate
      WHERE date < ${fromDate}
        AND currency_code IN (${Prisma.join(codes)})
      ORDER BY currency_code, date DESC
    `)) as Array<{
      currency_code: string
      day_key: string
      exchange_rate: number
    }>

    const byCurrency = new Map<string, Array<{ day: string; rate: number }>>()
    for (const row of [...seedRows, ...rangeRows]) {
      const currency = String(row.currency_code || '').trim().toUpperCase()
      if (!currency) continue
      const day = String(row.day_key || '').trim()
      const rate = Number(row.exchange_rate)
      if (!day || !Number.isFinite(rate) || rate <= 0) continue
      const list = byCurrency.get(currency) || []
      list.push({ day, rate })
      byCurrency.set(currency, list)
    }

    for (const [currency, list] of byCurrency.entries()) {
      list.sort((a, b) => a.day.localeCompare(b.day))
      const deduped: Array<{ day: string; rate: number }> = []
      for (const item of list) {
        if (!deduped.length || deduped[deduped.length - 1].day !== item.day) {
          deduped.push(item)
        } else {
          deduped[deduped.length - 1] = item
        }
      }
      byCurrency.set(currency, deduped)
    }

    const map = new Map<string, number>()
    const fromDay = new Date(fromDate)
    const toDay = new Date(toDate)
    for (const currency of codes.map((c) => c.toUpperCase())) {
      const points = byCurrency.get(currency) || []
      let idx = 0
      let lastRate: number | null = null
      const d = new Date(fromDay)
      while (d <= toDay) {
        const dayKey = d.toISOString().slice(0, 10)
        while (idx < points.length && points[idx].day <= dayKey) {
          lastRate = points[idx].rate
          idx += 1
        }
        if (lastRate && lastRate > 0) {
          map.set(`${currency}|${dayKey}`, lastRate)
        }
        d.setUTCDate(d.getUTCDate() + 1)
      }
    }

    return map
  }

  private async syncServiceLevelFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
    identityMaps: IntegrationIdentityMaps,
  ) {
    const awsRows = await this.fetchAwsServiceLevelRowsFromClickhouse(
      fromDateStr,
      toDateStr,
      orgId,
    )
    const azureRows = await this.fetchAzureServiceLevelRowsFromClickhouse(
      fromDateStr,
      toDateStr,
      orgId,
    )
    const gcpRows = await this.fetchGcpServiceLevelRowsFromClickhouse(
      fromDateStr,
      toDateStr,
      orgId,
    )
    const ociRows = await this.fetchOciServiceLevelRowsFromClickhouse(
      fromDateStr,
      toDateStr,
      orgId,
    )
    const tencentRows = await this.fetchTencentServiceLevelRowsFromClickhouse(
      fromDateStr,
      toDateStr,
      orgId,
    )
    const huaweiRows = await this.fetchHuaweiServiceLevelRowsFromClickhouse(
      fromDateStr,
      toDateStr,
      orgId,
    )

    const exchangeMap = await this.getExchangeRateMap(
      fromDateStr,
      toDateStr,
      [
        ...azureRows.map((row) => row.currencyUnit || 'USD'),
        ...ociRows.map((row) => row.currencyUnit || 'USD'),
        ...tencentRows.map((row) => row.currencyUnit || 'USD'),
        ...huaweiRows.map((row) => row.currencyUnit || 'USD'),
      ],
    )

    let awsMissing = 0
    let azureMissing = 0
    let gcpMissing = 0
    let ociMissing = 0
    let tencentMissing = 0
    let huaweiMissing = 0
    const awsMissingIdentities = new Set<string>()
    const azureMissingIdentities = new Set<string>()
    const gcpMissingIdentities = new Set<string>()
    const ociMissingIdentities = new Set<string>()
    const tencentMissingIdentities = new Set<string>()
    const huaweiMissingIdentities = new Set<string>()

    const mappedAws = awsRows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          awsMissing += 1
          return null
        }
        const integration = identityMaps.aws.get(identity)
        const integrationId = integration?.id ?? null
        const identityName = integration?.name ?? identity
        if (!integrationId) {
          awsMissing += 1
          if (awsMissingIdentities.size < 10) {
            awsMissingIdentities.add(identity)
          }
        }
        return {
          orgId,
          provider: integration?.provider ?? 'AWS',
          identity,
          identityName,
          integrationId,
          serviceName: row.serviceName,
          date: this.parseClickhouseDate(row.date),
          actualCost: this.toNumberOrNull(row.actualCost),
          actualCostInUsd: this.toNumberOrNull(row.actualCostInUsd),
          currencyUnit: row.currencyUnit ?? 'USD',
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    }>

    const mappedAzure = azureRows
      .map((row) => {
        const identity = this.normalizeIdentity(row.subscription_id)
        if (!identity) {
          azureMissing += 1
          return null
        }
        const integration = identityMaps.azure.get(identity)
        const integrationId = integration?.id ?? null
        const identityName = integration?.name ?? identity
        if (!integrationId) {
          azureMissing += 1
          if (azureMissingIdentities.size < 10) {
            azureMissingIdentities.add(identity)
          }
        }
        const dateKey = String(row.date)
        const currency = row.currencyUnit
          ? row.currencyUnit.toUpperCase()
          : 'USD'
        const rate =
          currency === 'USD'
            ? 1
            : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0
        return {
          orgId,
          provider: integration?.provider ?? 'AZURE',
          identity,
          identityName,
          integrationId,
          serviceName: row.serviceName,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    }>

    const mappedGcp = gcpRows
      .map((row) => {
        const identity = this.normalizeIdentity(row.project_id)
        if (!identity) {
          gcpMissing += 1
          return null
        }
        const integration = identityMaps.gcp.get(identity)
        const integrationId = integration?.id ?? null
        const identityName = integration?.name ?? identity
        if (!integrationId) {
          gcpMissing += 1
          if (gcpMissingIdentities.size < 10) {
            gcpMissingIdentities.add(identity)
          }
        }
        return {
          orgId,
          provider: integration?.provider ?? 'GCP',
          identity,
          identityName,
          integrationId,
          serviceName: row.serviceName,
          date: this.parseClickhouseDate(row.date),
          actualCost: this.toNumberOrNull(row.actualCost),
          actualCostInUsd: this.toNumberOrNull(row.actualCostInUsd),
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    }>

    const mappedOci = ociRows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          ociMissing += 1
          return null
        }
        const integration = identityMaps.oci.get(identity)
        const integrationId = integration?.id ?? null
        const identityName = integration?.name ?? identity
        if (!integrationId) {
          ociMissing += 1
          if (ociMissingIdentities.size < 10) {
            ociMissingIdentities.add(identity)
          }
        }
        const dateKey = String(row.date)
        const currency = row.currencyUnit ? row.currencyUnit.toUpperCase() : 'USD'
        const rate =
          currency === 'USD' ? 1 : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0
        return {
          orgId,
          provider: integration?.provider ?? 'ORACLE',
          identity,
          identityName,
          integrationId,
          serviceName: row.serviceName,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    }>

    const mappedTencent = tencentRows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          tencentMissing += 1
          return null
        }
        const integration = identityMaps.tencent.get(identity)
        const integrationId = integration?.id ?? null
        const identityName = integration?.name ?? identity
        if (!integrationId) {
          tencentMissing += 1
          if (tencentMissingIdentities.size < 10) {
            tencentMissingIdentities.add(identity)
          }
        }
        const dateKey = String(row.date)
        const currency = row.currencyUnit ? row.currencyUnit.toUpperCase() : 'USD'
        const rate =
          currency === 'USD' ? 1 : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0
        return {
          orgId,
          provider: integration?.provider ?? 'TCC',
          identity,
          identityName,
          integrationId,
          serviceName: row.serviceName,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? null,
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    }>

    const mappedHuawei = huaweiRows
      .map((row) => {
        const identity = this.normalizeIdentity(row.account_id)
        if (!identity) {
          huaweiMissing += 1
          return null
        }
        const integration =
          identityMaps.huawei.get(identity) ?? null
        const integrationId = integration?.id ?? null
        const identityName = integration?.name ?? identity
        if (!integrationId) {
          huaweiMissing += 1
          if (huaweiMissingIdentities.size < 10) {
            huaweiMissingIdentities.add(identity)
          }
        }
        const dateKey = String(row.date)
        const currency = row.currencyUnit ? row.currencyUnit.toUpperCase() : 'USD'
        const rate =
          currency === 'USD' ? 1 : exchangeMap.get(`${currency}|${dateKey}`) || 0
        const actualCost = this.toNumberOrNull(row.actualCost) ?? 0
        const actualCostInUsd = rate > 0 ? actualCost / rate : 0
        return {
          orgId,
          provider: integration?.provider ?? 'HUAWEI',
          identity,
          identityName,
          integrationId,
          serviceName: row.serviceName,
          date: this.parseClickhouseDate(row.date),
          actualCost,
          actualCostInUsd,
          currencyUnit: row.currencyUnit ?? 'USD',
          usageQuantity: this.toNumberOrNull(row.usageQuantity),
          usageUnit: row.usageUnit ?? null,
        }
      })
      .filter(Boolean) as Array<{
      orgId: number
      provider: string
      identity: string
      identityName: string
      integrationId: number | null
      serviceName: string
      date: Date
      actualCost: number | null
      actualCostInUsd: number | null
      currencyUnit: string | null
      usageQuantity: number | null
      usageUnit: string | null
    }>

    if (awsMissing) {
      this.logger.warn(
        `(v2) AWS ClickHouse rows missing integration mapping (still inserted by identity): ${awsMissing}`,
      )
      if (awsMissingIdentities.size) {
        this.logger.warn(
          `(v2) AWS missing identities sample: ${Array.from(awsMissingIdentities).join(', ')}`,
        )
      }
    }
    if (azureMissing) {
      this.logger.warn(
        `(v2) Azure ClickHouse rows missing integration mapping (still inserted by identity): ${azureMissing}`,
      )
      if (azureMissingIdentities.size) {
        this.logger.warn(
          `(v2) Azure missing identities sample: ${Array.from(azureMissingIdentities).join(', ')}`,
        )
      }
    }
    if (gcpMissing) {
      this.logger.warn(
        `(v2) GCP ClickHouse rows missing integration mapping (still inserted by identity): ${gcpMissing}`,
      )
      if (gcpMissingIdentities.size) {
        this.logger.warn(
          `(v2) GCP missing identities sample: ${Array.from(gcpMissingIdentities).join(', ')}`,
        )
      }
    }
    if (ociMissing) {
      this.logger.warn(
        `(v2) OCI ClickHouse rows missing integration mapping (still inserted by identity): ${ociMissing}`,
      )
      if (ociMissingIdentities.size) {
        this.logger.warn(
          `(v2) OCI missing identities sample: ${Array.from(ociMissingIdentities).join(', ')}`,
        )
      }
    }
    if (tencentMissing) {
      this.logger.warn(
        `(v2) Tencent ClickHouse rows missing integration mapping (still inserted by identity): ${tencentMissing}`,
      )
      if (tencentMissingIdentities.size) {
        this.logger.warn(
          `(v2) Tencent missing identities sample: ${Array.from(tencentMissingIdentities).join(', ')}`,
        )
      }
    }
    if (huaweiMissing) {
      this.logger.warn(
        `(v2) Huawei ClickHouse rows missing integration mapping (still inserted by identity): ${huaweiMissing}`,
      )
      if (huaweiMissingIdentities.size) {
        this.logger.warn(
          `(v2) Huawei missing identities sample: ${Array.from(huaweiMissingIdentities).join(', ')}`,
        )
      }
    }

    const allRows = [
      ...mappedAws,
      ...mappedAzure,
      ...mappedGcp,
      ...mappedOci,
      ...mappedTencent,
      ...mappedHuawei,
    ]
    const affected = await this.upsertCostDailyByServiceRows(allRows)
    this.logger.log(
      `(v2) ClickHouse service-level sync inserted/updated: ${allRows.length} rows`,
    )
    return affected
  }

  private async fetchAwsServiceLevelRowsFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
  ) {
    const tableName = this.getClickhouseTableName(orgId, 'aws_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping AWS service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        actualCostInUsd: number
        currencyUnit: string
        usageQuantity: number
        usageUnit: string | null
      }>
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_usage_account_id',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_usage_start_date',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_unblended_cost',
    ])
    const usageAmountCol = this.pickFirstExistingColumn(tableColumns, [
      'line_item_usage_amount',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'pricing_unit',
    ])
    const serviceCols = [
      'product_servicename',
      'product_name',
      'product_product_name',
      'line_item_product_code',
    ].filter((col) => tableColumns.has(col))

    if (
      !accountCol ||
      !dateCol ||
      !costCol ||
      !usageAmountCol ||
      !usageUnitCol ||
      !serviceCols.length
    ) {
      this.logger.warn(
        `(v2) AWS CUR table analytics.${tableName} is missing required columns for service sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}, usageAmountCol=${usageAmountCol}, usageUnitCol=${usageUnitCol}, serviceCols=${serviceCols.join(',')}. Skipping AWS service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        actualCostInUsd: number
        currencyUnit: string
        usageQuantity: number
        usageUnit: string | null
      }>
    }

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const usageAmountExpr = `${usageAmountCol}`
    const usageUnitExpr = `coalesce(nullIf(trim(toString(${usageUnitCol})), ''), 'Unknown')`
    const serviceExprParts = serviceCols.map(
      (col) =>
        `nullIf(nullIf(trimBoth(ifNull(toString(${col}), '')), '\\\\N'), '')`,
    )
    const serviceExpr = `coalesce(${serviceExprParts.join(', ')})`

    const fromDate = this.escapeClickhouseLiteral(fromDateStr)
    const toDate = this.escapeClickhouseLiteral(toDateStr)
    const query = `
      WITH
        costs AS (
          SELECT
            ${accountExpr} AS account_id,
            ${serviceExpr} AS serviceName,
            toDate(${dateExpr}) AS date,
            sum(${costExpr}) AS actualCost,
            sum(${costExpr}) AS actualCostInUsd,
            'USD' AS currencyUnit
          FROM analytics.${tableName}
          WHERE toDate(${dateExpr}) >= toDate('${fromDate}')
            AND toDate(${dateExpr}) <= toDate('${toDate}')
            AND ${costExpr} > 0
            AND ${serviceExpr} IS NOT NULL
          GROUP BY account_id, serviceName, date
        ),
        per_day AS (
          SELECT
            ${accountExpr} AS account_id,
            ${serviceExpr} AS serviceName,
            toDate(${dateExpr}) AS date,
            ${usageUnitExpr} AS usage_unit,
            sum(${usageAmountExpr}) AS usage_quantity,
            sum(${costExpr}) AS unit_cost
          FROM analytics.${tableName}
          WHERE toDate(${dateExpr}) >= toDate('${fromDate}')
            AND toDate(${dateExpr}) <= toDate('${toDate}')
            AND ${serviceExpr} IS NOT NULL
          GROUP BY account_id, serviceName, date, usage_unit
        ),
        unit_costs AS (
          SELECT account_id, serviceName, usage_unit, sum(unit_cost) AS total_cost
          FROM per_day
          GROUP BY account_id, serviceName, usage_unit
        ),
        canonical AS (
          SELECT account_id, serviceName, argMax(usage_unit, total_cost) AS usage_unit
          FROM unit_costs
          GROUP BY account_id, serviceName
        ),
        selected AS (
          SELECT p.account_id, p.serviceName, p.date, p.usage_unit, p.usage_quantity
          FROM per_day p
          INNER JOIN canonical c
            ON c.account_id = p.account_id
           AND c.serviceName = p.serviceName
           AND c.usage_unit = p.usage_unit
        )
      SELECT
        c.account_id,
        c.serviceName,
        c.date,
        c.actualCost,
        c.actualCostInUsd,
        c.currencyUnit,
        s.usage_quantity AS usageQuantity,
        s.usage_unit AS usageUnit
      FROM costs c
      LEFT JOIN selected s
        ON s.account_id = c.account_id
       AND s.serviceName = c.serviceName
       AND s.date = c.date
    `
    return (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      date: string
      actualCost: number
      actualCostInUsd: number
      currencyUnit: string
      usageQuantity: number
      usageUnit: string | null
    }>
  }

  private async fetchAzureServiceLevelRowsFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
  ) {
    const tableName = this.getClickhouseTableName(orgId, 'azure_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping Azure service sync.`,
      )
      return [] as Array<{
        subscription_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const subscriptionCol = this.pickFirstExistingColumn(tableColumns, [
      'subscription_id',
      'subscription_guid',
      'subscriptionId',
      'subscriptionGuid',
    ])
    const serviceNameCols = [
      'meter_category',
      'consumed_service',
      'service_family',
      'product_name',
      'meterCategory',
      'consumedService',
      'serviceFamily',
      'productName',
    ].filter((col) => tableColumns.has(col))
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'date',
      'service_period_start_date',
      'billing_period_start_date',
      'usage_date_time',
      'usageDateTime',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'cost_in_billing_currency',
      'costInBillingCurrency',
      'cost',
      'pre_tax_cost',
      'preTaxCost',
    ])
    if (!subscriptionCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) Azure CUR table analytics.${tableName} is missing required columns for service sync. ` +
          `subscriptionCol=${subscriptionCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping Azure service sync.`,
      )
      return [] as Array<{
        subscription_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }
    const currencyCol = this.pickFirstExistingColumn(tableColumns, [
      'billing_currency_code',
      'billing_currency',
      'billingCurrencyCode',
      'billingCurrency',
      'currency',
    ])
    const quantityCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_quantity',
      'quantity',
      'usageQuantity',
    ])
    const chargeTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'charge_type',
      'chargeType',
    ])
    const frequencyCol = this.pickFirstExistingColumn(tableColumns, [
      'frequency',
    ])
    const termCol = this.pickFirstExistingColumn(tableColumns, ['term'])
    const pricingModelCol = this.pickFirstExistingColumn(tableColumns, [
      'pricing_model',
      'pricingModel',
    ])
    const publisherTypeCol = this.pickFirstExistingColumn(tableColumns, [
      'publisher_type',
      'publisherType',
    ])
    const unitCol = this.pickFirstExistingColumn(tableColumns, [
      'unit_of_measure',
      'unitOfMeasure',
      'unit',
    ])

    const subscriptionExpr = `toString(${subscriptionCol})`
    const serviceNameExprFromColumns = serviceNameCols.length
      ? `coalesce(${serviceNameCols
          .map(
            (col) =>
              `nullIf(nullIf(trimBoth(ifNull(toString(${col}), '')), '\\\\N'), '')`,
          )
          .join(', ')})`
      : `NULL`
    const chargeTypeExpr = chargeTypeCol
      ? `lower(ifNull(toString(${chargeTypeCol}), ''))`
      : `''`
    const frequencyExpr = frequencyCol
      ? `lower(ifNull(toString(${frequencyCol}), ''))`
      : `''`
    const termExpr = termCol ? `lower(ifNull(toString(${termCol}), ''))` : `''`
    const pricingModelExpr = pricingModelCol
      ? `lower(ifNull(toString(${pricingModelCol}), ''))`
      : `''`
    const publisherTypeExpr = publisherTypeCol
      ? `lower(ifNull(toString(${publisherTypeCol}), ''))`
      : `''`
    const purchaseServiceExpr = `multiIf(
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${pricingModelExpr}, 'saving') > 0, 'savings plan purchase',
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${pricingModelExpr}, 'reservation') > 0, 'reservation purchase',
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${termExpr}, '3year') > 0 AND ${frequencyExpr} = 'monthly', 'savings plan purchase',
      ${chargeTypeExpr} = 'purchase' AND positionUTF8(${publisherTypeExpr}, 'market') > 0, 'marketplace purchase',
      ${chargeTypeExpr} = 'purchase', 'other billing charge',
      NULL
    )`
    const serviceNameExpr = serviceNameCols.length
      ? `coalesce(${purchaseServiceExpr}, ${serviceNameExprFromColumns})`
      : `coalesce(${purchaseServiceExpr}, 'other billing charge')`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const quantityExpr = quantityCol ? `${quantityCol}` : '0'
    const unitExpr = unitCol ? `toString(${unitCol})` : 'NULL'

    const fromDate = this.escapeClickhouseLiteral(fromDateStr)
    const toDate = this.escapeClickhouseLiteral(toDateStr)
    const query = `
      WITH
        costs AS (
          SELECT
            ${subscriptionExpr} AS subscription_id,
            lower(${serviceNameExpr}) AS serviceName,
            toDate(${dateExpr}) AS date,
            sum(${costExpr}) AS actualCost,
            ${currencyExpr} AS currencyUnit
          FROM analytics.${tableName}
          WHERE toDate(${dateExpr}) >= toDate('${fromDate}')
            AND toDate(${dateExpr}) <= toDate('${toDate}')
            AND ${serviceNameExpr} IS NOT NULL
            AND ${costExpr} > 0
          GROUP BY subscription_id, serviceName, date, currencyUnit
        ),
        src AS (
          SELECT
            ${subscriptionExpr} AS subscription_id,
            lower(${serviceNameExpr}) AS serviceName,
            toDate(${dateExpr}) AS date,
            ${unitExpr} AS raw_unit,
            ${quantityExpr} AS raw_quantity,
            sum(${costExpr}) AS unit_cost
          FROM analytics.${tableName}
          WHERE toDate(${dateExpr}) >= toDate('${fromDate}')
            AND toDate(${dateExpr}) <= toDate('${toDate}')
            AND ${serviceNameExpr} IS NOT NULL
          GROUP BY subscription_id, serviceName, date, raw_unit, raw_quantity
        ),
        normalized AS (
          SELECT
            subscription_id,
            serviceName,
            date,
            multiIf(raw_unit IN ('1K','10K','100K','1M'), 'Requests', raw_unit) AS usage_unit,
            multiIf(
              raw_unit = '1K', raw_quantity * 1000,
              raw_unit = '10K', raw_quantity * 10000,
              raw_unit = '100K', raw_quantity * 100000,
              raw_unit = '1M', raw_quantity * 1000000,
              raw_quantity
            ) AS usage_quantity,
            unit_cost
          FROM src
        ),
        per_day AS (
          SELECT subscription_id, serviceName, date, usage_unit,
                 sum(usage_quantity) AS usage_quantity,
                 sum(unit_cost) AS unit_cost
          FROM normalized
          GROUP BY subscription_id, serviceName, date, usage_unit
        ),
        unit_costs AS (
          SELECT subscription_id, serviceName, usage_unit, sum(unit_cost) AS total_cost
          FROM per_day
          GROUP BY subscription_id, serviceName, usage_unit
        ),
        canonical AS (
          SELECT subscription_id, serviceName, argMax(usage_unit, total_cost) AS usage_unit
          FROM unit_costs
          GROUP BY subscription_id, serviceName
        ),
        selected AS (
          SELECT p.subscription_id, p.serviceName, p.date, p.usage_unit, p.usage_quantity
          FROM per_day p
          INNER JOIN canonical c
            ON c.subscription_id = p.subscription_id
           AND c.serviceName = p.serviceName
           AND c.usage_unit = p.usage_unit
        )
      SELECT
        c.subscription_id,
        c.serviceName,
        c.date,
        c.actualCost,
        c.currencyUnit,
        s.usage_quantity AS usageQuantity,
        s.usage_unit AS usageUnit
      FROM costs c
      LEFT JOIN selected s
        ON s.subscription_id = c.subscription_id
       AND s.serviceName = c.serviceName
       AND s.date = c.date
    `
    return (await this.clickhouseService.query(query)) as Array<{
      subscription_id: string
      serviceName: string
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      usageUnit: string | null
    }>
  }

  private async fetchGcpServiceLevelRowsFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
  ) {
    const tableName = this.getClickhouseTableName(orgId, 'gcp_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping GCP service sync.`,
      )
      return [] as Array<{
        project_id: string
        serviceName: string
        date: string
        actualCost: number
        actualCostInUsd: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const projectCol = this.pickFirstExistingColumn(tableColumns, [
      'project_id',
      'projectId',
    ])
    const serviceCol = this.pickFirstExistingColumn(tableColumns, [
      'service_description',
      'serviceDescription',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_start_time',
      'usageStartTime',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, ['cost'])
    const currencyCol = this.pickFirstExistingColumn(tableColumns, ['currency'])
    const currencyRateCol = this.pickFirstExistingColumn(tableColumns, [
      'currency_conversion_rate',
      'currencyConversionRate',
    ])
    const usageAmountCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_amount',
      'usageAmount',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'usage_unit',
      'usageUnit',
      'pricingUnit',
    ])

    if (!projectCol || !serviceCol || !dateCol || !costCol || !usageAmountCol) {
      this.logger.warn(
        `(v2) GCP CUR table analytics.${tableName} is missing required columns for service sync. ` +
          `projectCol=${projectCol}, serviceCol=${serviceCol}, dateCol=${dateCol}, costCol=${costCol}, usageAmountCol=${usageAmountCol}. Skipping GCP service sync.`,
      )
      return [] as Array<{
        project_id: string
        serviceName: string
        date: string
        actualCost: number
        actualCostInUsd: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }

    const projectExpr = `toString(${projectCol})`
    const serviceExpr = `nullIf(nullIf(trimBoth(ifNull(toString(${serviceCol}), '')), '\\\\N'), '')`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const currencyRateExpr = currencyRateCol ? `${currencyRateCol}` : '0'
    const usageAmountExpr = `${usageAmountCol}`
    const usageUnitExpr = usageUnitCol
      ? `coalesce(nullIf(trim(toString(${usageUnitCol})), ''), 'Unknown')`
      : `'Unknown'`

    const fromDate = this.escapeClickhouseLiteral(fromDateStr)
    const toDate = this.escapeClickhouseLiteral(toDateStr)
    const query = `
      WITH
        costs AS (
          SELECT
            ${projectExpr} AS project_id,
            ${serviceExpr} AS serviceName,
            toDate(${dateExpr}) AS date,
            sum(${costExpr}) AS actualCost,
            sum(
              multiIf(
                ${currencyExpr} = 'USD', ${costExpr},
                ${currencyRateExpr} > 0, ${costExpr} / ${currencyRateExpr},
                0
              )
            ) AS actualCostInUsd,
            argMax(${currencyExpr}, ${costExpr}) AS currencyUnit
          FROM analytics.${tableName}
          WHERE toDate(${dateExpr}) >= toDate('${fromDate}')
            AND toDate(${dateExpr}) <= toDate('${toDate}')
            AND ${serviceExpr} IS NOT NULL
            AND ${costExpr} > 0
          GROUP BY project_id, serviceName, date
        ),
        per_day AS (
          SELECT
            ${projectExpr} AS project_id,
            ${serviceExpr} AS serviceName,
            toDate(${dateExpr}) AS date,
            ${usageUnitExpr} AS usage_unit,
            sum(${usageAmountExpr}) AS usage_quantity,
            sum(${costExpr}) AS unit_cost
          FROM analytics.${tableName}
          WHERE toDate(${dateExpr}) >= toDate('${fromDate}')
            AND toDate(${dateExpr}) <= toDate('${toDate}')
            AND ${serviceExpr} IS NOT NULL
          GROUP BY project_id, serviceName, date, usage_unit
        ),
        unit_costs AS (
          SELECT project_id, serviceName, usage_unit, sum(unit_cost) AS total_cost
          FROM per_day
          GROUP BY project_id, serviceName, usage_unit
        ),
        canonical AS (
          SELECT project_id, serviceName, argMax(usage_unit, total_cost) AS usage_unit
          FROM unit_costs
          GROUP BY project_id, serviceName
        ),
        selected AS (
          SELECT p.project_id, p.serviceName, p.date, p.usage_unit, p.usage_quantity
          FROM per_day p
          INNER JOIN canonical c
            ON c.project_id = p.project_id
           AND c.serviceName = p.serviceName
           AND c.usage_unit = p.usage_unit
        )
      SELECT
        c.project_id,
        c.serviceName,
        c.date,
        c.actualCost,
        c.actualCostInUsd,
        c.currencyUnit,
        s.usage_quantity AS usageQuantity,
        s.usage_unit AS usageUnit
      FROM costs c
      LEFT JOIN selected s
        ON s.project_id = c.project_id
       AND s.serviceName = c.serviceName
       AND s.date = c.date
    `
    return (await this.clickhouseService.query(query)) as Array<{
      project_id: string
      serviceName: string
      date: string
      actualCost: number
      actualCostInUsd: number
      currencyUnit: string | null
      usageQuantity: number
      usageUnit: string | null
    }>
  }

  private async fetchOciServiceLevelRowsFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
  ) {
    const tableName = this.getClickhouseTableName(orgId, 'oci_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping OCI service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'subscription_id',
      'compartment_id',
      'cloud_account_name',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'time_usage_started_date',
      'time_usage_started',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'computed_amount',
      'amount',
      'effective_cost',
    ])
    const serviceRawCol = this.pickFirstExistingColumn(tableColumns, [
      'service',
      'product_name',
      'sku_name',
    ])
    if (!accountCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) OCI CUR table analytics.${tableName} is missing required columns for service sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping OCI service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }

    const currencyCol = this.pickFirstExistingColumn(tableColumns, ['currency'])
    const usageQuantityCol = this.pickFirstExistingColumn(tableColumns, [
      'computed_quantity',
      'usage',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'unit',
      'usage_measure_id',
    ])
    const overageCol = this.pickFirstExistingColumn(tableColumns, [
      'overages_flag',
      'overage',
    ])
    const discountCol = this.pickFirstExistingColumn(tableColumns, ['discount'])

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const serviceRawExpr = serviceRawCol
      ? `nullIf(nullIf(trimBoth(ifNull(toString(${serviceRawCol}), '')), '\\\\N'), '')`
      : `NULL`
    const overageExpr = overageCol
      ? `lower(ifNull(toString(${overageCol}), ''))`
      : `''`
    const discountExpr = discountCol
      ? `ifNull(toFloat64OrNull(toString(${discountCol})), 0)`
      : `0`
    const serviceExpr = `multiIf(
      ${serviceRawExpr} IS NOT NULL, ${serviceRawExpr},
      ${overageExpr} IN ('1', 'true', 'yes', 'y'), 'overage charge',
      ${discountExpr} < 0, 'discount adjustment',
      'other billing charge'
    )`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const usageQuantityExpr = usageQuantityCol ? `${usageQuantityCol}` : `0`
    const usageUnitExpr = usageUnitCol ? `toString(${usageUnitCol})` : `NULL`

    const query = `
      SELECT
        ${accountExpr} AS account_id,
        lower(${serviceExpr}) AS serviceName,
        toDate(${dateExpr}) AS date,
        sum(${costExpr}) AS actualCost,
        argMax(${currencyExpr}, ${costExpr}) AS currencyUnit,
        sum(${usageQuantityExpr}) AS usageQuantity,
        argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit
      FROM analytics.${tableName}
      WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
        AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
        AND ${costExpr} > 0
        AND ${serviceExpr} IS NOT NULL
      GROUP BY account_id, serviceName, date
    `
    return (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      usageUnit: string | null
    }>
  }

  private async fetchTencentServiceLevelRowsFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
  ) {
    const tableName = this.getClickhouseTableName(orgId, 'tencent_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping Tencent service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'sub_account_id',
      'billing_account_id',
      'x_owner_account_id',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'charge_period_start',
      'billing_period_start',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'effective_cost',
      'billed_cost',
      'contracted_cost',
      'list_cost',
    ])
    const serviceRawCol = this.pickFirstExistingColumn(tableColumns, [
      'service_name',
      'service_category',
      'service_subcategory',
    ])
    if (!accountCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) Tencent CUR table analytics.${tableName} is missing required columns for service sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping Tencent service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }

    const currencyCol = this.pickFirstExistingColumn(tableColumns, ['billing_currency'])
    const usageQuantityCol = this.pickFirstExistingColumn(tableColumns, [
      'consumed_quantity',
      'pricing_quantity',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'consumed_unit',
      'pricing_unit',
    ])
    const chargeCategoryCol = this.pickFirstExistingColumn(tableColumns, [
      'charge_category',
      'pricing_category',
      'commitment_discount_type',
      'charge_class',
    ])
    const publisherCol = this.pickFirstExistingColumn(tableColumns, [
      'publisher_name',
      'provider_name',
    ])

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const serviceRawExpr = serviceRawCol
      ? `nullIf(nullIf(trimBoth(ifNull(toString(${serviceRawCol}), '')), '\\\\N'), '')`
      : `NULL`
    const chargeCategoryExpr = chargeCategoryCol
      ? `lower(ifNull(toString(${chargeCategoryCol}), ''))`
      : `''`
    const publisherExpr = publisherCol
      ? `lower(ifNull(toString(${publisherCol}), ''))`
      : `''`
    const serviceExpr = `multiIf(
      ${serviceRawExpr} IS NOT NULL, ${serviceRawExpr},
      positionUTF8(${chargeCategoryExpr}, 'reservation') > 0 OR positionUTF8(${chargeCategoryExpr}, 'reserved') > 0, 'reserved instance fee',
      positionUTF8(${chargeCategoryExpr}, 'saving') > 0 OR positionUTF8(${chargeCategoryExpr}, 'commit') > 0, 'savings plan fee',
      positionUTF8(${chargeCategoryExpr}, 'market') > 0 OR ${publisherExpr} != '', 'marketplace purchase',
      'other billing charge'
    )`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const usageQuantityExpr = usageQuantityCol ? `${usageQuantityCol}` : `0`
    const usageUnitExpr = usageUnitCol ? `toString(${usageUnitCol})` : `NULL`

    const query = `
      SELECT
        ${accountExpr} AS account_id,
        lower(${serviceExpr}) AS serviceName,
        toDate(${dateExpr}) AS date,
        sum(${costExpr}) AS actualCost,
        argMax(${currencyExpr}, ${costExpr}) AS currencyUnit,
        sum(${usageQuantityExpr}) AS usageQuantity,
        argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit
      FROM analytics.${tableName}
      WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
        AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
        AND ${costExpr} > 0
        AND ${serviceExpr} IS NOT NULL
      GROUP BY account_id, serviceName, date
    `
    return (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      usageUnit: string | null
    }>
  }

  private async fetchHuaweiServiceLevelRowsFromClickhouse(
    fromDateStr: string,
    toDateStr: string,
    orgId: number,
  ) {
    const tableName = this.getClickhouseTableName(orgId, 'huawei_cur')
    if (!(await this.clickhouseTableExists('analytics', tableName))) {
      this.logger.warn(
        `(v2) ClickHouse table analytics.${tableName} not found. Skipping Huawei service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }
    const tableColumns = await this.getClickhouseTableColumns('analytics', tableName)
    const accountCol = this.pickFirstExistingColumn(tableColumns, [
      'cloud_account_name',
      'customer_id',
    ])
    const dateCol = this.pickFirstExistingColumn(tableColumns, [
      'bill_date',
      'consume_time',
    ])
    const costCol = this.pickFirstExistingColumn(tableColumns, [
      'amount',
      'official_amount',
      'cash_amount',
    ])
    const serviceRawCol = this.pickFirstExistingColumn(tableColumns, [
      'cloud_service_type_name',
      'product_name',
      'cloud_service_type',
    ])
    if (!accountCol || !dateCol || !costCol) {
      this.logger.warn(
        `(v2) Huawei CUR table analytics.${tableName} is missing required columns for service sync. ` +
          `accountCol=${accountCol}, dateCol=${dateCol}, costCol=${costCol}. Skipping Huawei service sync.`,
      )
      return [] as Array<{
        account_id: string
        serviceName: string
        date: string
        actualCost: number
        currencyUnit: string | null
        usageQuantity: number
        usageUnit: string | null
      }>
    }

    const currencyCol = this.pickFirstExistingColumn(tableColumns, ['currency'])
    const usageQuantityCol = this.pickFirstExistingColumn(tableColumns, [
      'usage',
      'ri_usage',
    ])
    const usageUnitCol = this.pickFirstExistingColumn(tableColumns, [
      'unit',
      'usage_measure_id',
    ])
    const chargeModeCol = this.pickFirstExistingColumn(tableColumns, ['charge_mode'])
    const periodTypeCol = this.pickFirstExistingColumn(tableColumns, ['period_type'])
    const billTypeCol = this.pickFirstExistingColumn(tableColumns, ['bill_type'])

    const accountExpr = `toString(${accountCol})`
    const dateExpr = `${dateCol}`
    const costExpr = `${costCol}`
    const serviceRawExpr = serviceRawCol
      ? `nullIf(nullIf(trimBoth(ifNull(toString(${serviceRawCol}), '')), '\\\\N'), '')`
      : `NULL`
    const chargeModeExpr = chargeModeCol
      ? `lower(ifNull(toString(${chargeModeCol}), ''))`
      : `''`
    const periodTypeExpr = periodTypeCol
      ? `lower(ifNull(toString(${periodTypeCol}), ''))`
      : `''`
    const billTypeExpr = billTypeCol
      ? `lower(ifNull(toString(${billTypeCol}), ''))`
      : `''`
    const serviceExpr = `multiIf(
      ${serviceRawExpr} IS NOT NULL, ${serviceRawExpr},
      positionUTF8(${chargeModeExpr}, 'ri') > 0 OR positionUTF8(${chargeModeExpr}, 'reserved') > 0, 'reserved instance fee',
      positionUTF8(${periodTypeExpr}, 'month') > 0 OR positionUTF8(${periodTypeExpr}, 'year') > 0, 'subscription charge',
      positionUTF8(${billTypeExpr}, 'adjust') > 0, 'adjustment',
      'other billing charge'
    )`
    const currencyExpr = currencyCol ? `toString(${currencyCol})` : `'USD'`
    const usageQuantityExpr = usageQuantityCol ? `${usageQuantityCol}` : `0`
    const usageUnitExpr = usageUnitCol ? `toString(${usageUnitCol})` : `NULL`

    const query = `
      SELECT
        ${accountExpr} AS account_id,
        lower(${serviceExpr}) AS serviceName,
        toDate(${dateExpr}) AS date,
        sum(${costExpr}) AS actualCost,
        argMax(${currencyExpr}, ${costExpr}) AS currencyUnit,
        sum(${usageQuantityExpr}) AS usageQuantity,
        argMax(${usageUnitExpr}, ${costExpr}) AS usageUnit
      FROM analytics.${tableName}
      WHERE toDate(${dateExpr}) >= toDate('${this.escapeClickhouseLiteral(fromDateStr)}')
        AND toDate(${dateExpr}) <= toDate('${this.escapeClickhouseLiteral(toDateStr)}')
        AND ${costExpr} > 0
        AND ${serviceExpr} IS NOT NULL
      GROUP BY account_id, serviceName, date
    `
    return (await this.clickhouseService.query(query)) as Array<{
      account_id: string
      serviceName: string
      date: string
      actualCost: number
      currencyUnit: string | null
      usageQuantity: number
      usageUnit: string | null
    }>
  }

  async enrichMissingInsights(days: number, from?: Date, to?: Date) {
    this.logger.log('(v2) Generating AI insights for recent service groups...')

    // Build explicit UTC date boundaries to avoid CURRENT_DATE ambiguity
    let fromDate: Date
    let toDate: Date
    
    if (from && to) {
      fromDate = new Date(from)
      toDate = new Date(to)
      toDate.setHours(23, 59, 59, 999)
    } else {
      const now = new Date()
      toDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0))
      fromDate = new Date(toDate)
      fromDate.setUTCDate(toDate.getUTCDate() - days)
    }
    
    const fromDateStr = fromDate.toISOString().split('T')[0]
    const toDateStr = toDate.toISOString().split('T')[0]

    // Get service-level aggregated data (same structure as getTopServiceAnomalies)
    // This groups by (orgId, serviceName, date) and finds services that need AI insights
    const servicesToEnrich = await this.prisma.$queryRawUnsafe(`
      SELECT
        i."orgId",
        CASE 
          WHEN COUNT(DISTINCT i.provider) = 1 THEN MIN(i.provider::text)::text 
          ELSE 'MULTI' 
        END AS provider,
        INITCAP(cdbs."serviceName") AS "serviceName",
        cdbs.date,
        ROUND(SUM("averageInUsd")::numeric, 2) AS "averageInUsd",
        ROUND(SUM("actualCostInUsd")::numeric, 2) AS "actualCostInUsd",
        ROUND(SUM("impactCost")::numeric, 2) AS "impactCost",
        ROUND(
          CASE 
            WHEN SUM("averageInUsd") > 0 
            THEN ((SUM("actualCostInUsd") - SUM("averageInUsd")) / SUM("averageInUsd")) * 100
            ELSE NULL
          END::numeric, 2
        ) AS "impactPercent",
        CASE
          WHEN SUM("averageInUsd") IS NULL OR SUM("averageInUsd") = 0 THEN 'Low'
          WHEN ABS(SUM("impactCost") / NULLIF(SUM("averageInUsd"), 0)) >= 0.30 THEN 'High'
          WHEN ABS(SUM("impactCost") / NULLIF(SUM("averageInUsd"), 0)) >= 0.20 THEN 'Medium'
          ELSE 'Low'
        END AS "severity",
        -- Get the dominant usage unit for this service group
        (
          SELECT u."usageUnit"
          FROM (
            SELECT "usageUnit", SUM("actualCostInUsd") AS cost_sum
            FROM cloud_provider_driver.cost_daily_by_service u
            JOIN cloud_provider_driver.integration su ON su.id = u."integrationId"
            WHERE su."orgId" = i."orgId"
              AND u.date >= '${fromDateStr}'::date
              AND u.date <= '${toDateStr}'::date
              AND u."serviceName" = cdbs."serviceName"
              AND u."usageUnit" IS NOT NULL
            GROUP BY "usageUnit"
            ORDER BY cost_sum DESC NULLS LAST
            LIMIT 1
          ) u
        ) AS "usageUnit",
        ROUND(SUM("averageUsage")::numeric, 6) AS "averageUsage",
        ROUND(SUM("usageImpact")::numeric, 6) AS "usageImpact",
        ROUND(
          CASE 
            WHEN SUM("averageUsage") > 0 
            THEN ((SUM("usageImpact")) / NULLIF(SUM("averageUsage"), 0)) * 100
            ELSE NULL
          END::numeric, 2
        ) AS "usageImpactPercent",
        -- Get breakdown of integrations for this service (for rich context)
        (
          SELECT json_agg(row_to_json(b) ORDER BY ABS(b."impactCost") DESC) AS breakdown
          FROM (
            SELECT
              sub."integrationId",
              (SELECT ii."name" FROM cloud_provider_driver.integration ii WHERE ii.id = sub."integrationId") AS "integrationName",
              ROUND(SUM(sub."averageInUsd")::numeric, 2) AS "averageInUsd",
              ROUND(SUM(sub."actualCostInUsd")::numeric, 2) AS "actualCostInUsd",
              ROUND(SUM(sub."impactCost")::numeric, 2) AS "impactCost",
              ROUND(
                CASE WHEN SUM(sub."averageInUsd") > 0 
                     THEN ((SUM(sub."actualCostInUsd") - SUM(sub."averageInUsd")) / SUM(sub."averageInUsd")) * 100
                     ELSE NULL END::numeric, 2) AS "impactPercent"
            FROM cloud_provider_driver.cost_daily_by_service sub
            JOIN cloud_provider_driver.integration isub ON isub.id = sub."integrationId"
            WHERE isub."orgId" = i."orgId"
              AND sub.date >= '${fromDateStr}'::date
              AND sub.date <= '${toDateStr}'::date
              AND lower(sub."serviceName") = lower(cdbs."serviceName")
              AND sub."isAnomaly" = true
            GROUP BY sub."integrationId"
          ) b
        ) AS breakdown
      FROM cloud_provider_driver.cost_daily_by_service cdbs
      JOIN cloud_provider_driver.integration i ON i.id = cdbs."integrationId"
      WHERE i."orgId" IN (
        -- Only include orgs that have services needing AI insights
        SELECT DISTINCT ii."orgId"
        FROM cloud_provider_driver.cost_daily_by_service cc
        JOIN cloud_provider_driver.integration ii ON ii.id = cc."integrationId"
        WHERE cc.date >= '${fromDateStr}'::date
          AND cc.date <= '${toDateStr}'::date
          AND cc."isAnomaly" = true
          AND (cc."aiInsights" IS NULL OR NOT (cc."aiInsights" ? 'serviceRca'))
      )
        AND cdbs.date >= '${fromDateStr}'::date
        AND cdbs.date <= '${toDateStr}'::date
        AND cdbs."isAnomaly" = true
      GROUP BY i."orgId", cdbs."serviceName", cdbs.date
      HAVING COUNT(CASE WHEN cdbs."aiInsights" IS NULL OR NOT (cdbs."aiInsights" ? 'serviceRca') THEN 1 END) > 0  -- Missing service RCA
      ORDER BY SUM(cdbs."impactCost") DESC
    `) as any[]

    this.logger.log(`(v2) Service groups eligible for GenAI enrichment: ${servicesToEnrich.length} from=${fromDate.toISOString()} to=${toDate.toISOString()}`)

    const genAiUrl = process.env.GENAI_INSIGHTS_URL || 'https://genai-insights-prod.cloudverse.ai/generate_insights'
    const headers = { 'Content-Type': 'application/json' }
    const concurrency = Number(process.env.GENAI_ENRICH_CONCURRENCY || 3) // Lower for service-level
    let processed = 0
    let succeeded = 0
    let failed = 0

    for (let i = 0; i < servicesToEnrich.length; i += concurrency) {
      const chunk = servicesToEnrich.slice(i, i + concurrency)
      await Promise.all(
        chunk.map(async (serviceGroup) => {
          try {
            // Build rich payload with service-level aggregated data (same as getTopServiceAnomalies)
            const breakdown = Array.isArray(serviceGroup.breakdown) ? serviceGroup.breakdown : []
            const isPositiveAnomaly = (serviceGroup.impactCost || 0) >= 0
            const anomalyDirection = isPositiveAnomaly ? 'increase' : 'decrease'
            const payload = {
              provider: serviceGroup.provider,
              serviceName: serviceGroup.serviceName,
              averageInUsd: serviceGroup.averageInUsd,
              actualCostInUsd: serviceGroup.actualCostInUsd,
              impactCost: serviceGroup.impactCost,
              impactPercent: serviceGroup.impactPercent,
              severity: serviceGroup.severity,
              // Explicit anomaly type for AI to understand the context
              anomalyType: isPositiveAnomaly ? 'positive' : 'negative',
              anomalyDirection: anomalyDirection,
              // Clear instruction for AI on what type of insights to generate
              insightType: isPositiveAnomaly ? 'optimization' : 'investigation',
              description: `${serviceGroup.serviceName} service-level ${isPositiveAnomaly ? 'COST INCREASE' : 'COST DECREASE'} anomaly with ${Math.abs(serviceGroup.impactPercent || 0).toFixed(2)}% ${anomalyDirection} ($${Math.abs(serviceGroup.impactCost || 0).toFixed(2)}) across ${breakdown.length} account(s). ${isPositiveAnomaly ? 'Recommend cost optimization actions.' : 'Investigate the cause of this cost reduction and identify if it can be replicated to other services.'}`,
              date: new Date(serviceGroup.date).toISOString(),
              usageUnit: serviceGroup.usageUnit,
              averageUsage: serviceGroup.averageUsage,
              usageImpact: serviceGroup.usageImpact,
              usageImpactPercent: serviceGroup.usageImpactPercent,
              breakdown: breakdown.map((b: any) => ({
                integrationId: b.integrationId,
                integrationName: b.integrationName,
                averageInUsd: b.averageInUsd,
                actualCostInUsd: b.actualCostInUsd,
                impactCost: b.impactCost,
                impactPercent: b.impactPercent,
              })),
            }

            let attempt = 0
            let saved = false
            while (attempt < 3 && !saved) { // Increased to 3 attempts
              try {
                const response = await HttpUtils.postJson(genAiUrl, { data: payload }, headers)

                // Save to the highest impact integration (same logic as getTopServiceAnomalies)
                const target = breakdown.length > 0 ? breakdown[0] : null
                if (target && target.integrationId) {
                  // AI Insights with retry
                  let aiInsightsSaved = false
                  let aiAttempt = 0
                  while (aiAttempt < 3 && !aiInsightsSaved) {
                    try {
                      await this.costDailyService.upsertServiceAnomalyInsights(serviceGroup.orgId, {
                        integrationId: Number(target.integrationId),
                        serviceName: serviceGroup.serviceName,
                        date: new Date(serviceGroup.date),
                        insights: response,
                      })
                      aiInsightsSaved = true
                      this.logger.log(`AI insights saved for ${serviceGroup.serviceName} (attempt ${aiAttempt + 1})`)
                    } catch (aiError) {
                      aiAttempt += 1
                      this.logger.warn(`AI insights save attempt ${aiAttempt} failed for ${serviceGroup.serviceName}:`, (aiError as any)?.message || aiError)
                      if (aiAttempt >= 3) {
                        throw aiError
                      }
                      await new Promise(resolve => setTimeout(resolve, 1000 * aiAttempt)) // Exponential backoff
                    }
                  }

                  // Service RCA with retry
                  let serviceRcaSaved = false
                  let serviceRcaAttempt = 0
                  while (serviceRcaAttempt < 3 && !serviceRcaSaved) {
                    try {
                      await this.generateRcaInsightsForService(serviceGroup, breakdown)
                      serviceRcaSaved = true
                      this.logger.log(`Service RCA saved for ${serviceGroup.serviceName} (attempt ${serviceRcaAttempt + 1})`)
                    } catch (rcaError) {
                      serviceRcaAttempt += 1
                      this.logger.warn(`Service RCA attempt ${serviceRcaAttempt} failed for ${serviceGroup.serviceName}:`, (rcaError as any)?.message || rcaError)
                      if (serviceRcaAttempt >= 3) {
                        this.logger.error(`All service RCA attempts failed for ${serviceGroup.serviceName}`)
                        // Don't throw - continue with account RCA
                      }
                      await new Promise(resolve => setTimeout(resolve, 1000 * serviceRcaAttempt)) // Exponential backoff
                    }
                  }

                  // Account-level RCA with retry
                  let accountRcaSaved = false
                  let accountRcaAttempt = 0
                  while (accountRcaAttempt < 3 && !accountRcaSaved) {
                    try {
                      await this.generateAccountLevelRcaForService(serviceGroup, breakdown)
                      accountRcaSaved = true
                      this.logger.log(`Account RCA saved for ${serviceGroup.serviceName} (attempt ${accountRcaAttempt + 1})`)
                    } catch (accountRcaError) {
                      accountRcaAttempt += 1
                      this.logger.warn(`Account RCA attempt ${accountRcaAttempt} failed for ${serviceGroup.serviceName}:`, (accountRcaError as any)?.message || accountRcaError)
                      if (accountRcaAttempt >= 3) {
                        this.logger.error(`All account RCA attempts failed for ${serviceGroup.serviceName}`)
                        // Don't throw - continue
                      }
                      await new Promise(resolve => setTimeout(resolve, 1000 * accountRcaAttempt)) // Exponential backoff
                    }
                  }

                  saved = true
                  succeeded += 1
                }
              } catch (e) {
                attempt += 1
                this.logger.warn(`Overall attempt ${attempt} failed for ${serviceGroup.serviceName}:`, (e as any)?.message || e)
                if (attempt >= 3) {
                  throw e
                }
                await new Promise(resolve => setTimeout(resolve, 2000 * attempt)) // Exponential backoff
              }
            }
          } catch (err) {
            failed += 1
            this.logger.warn(`(v2) Failed to generate AI insights for service ${serviceGroup.provider}:${serviceGroup.serviceName} (org ${serviceGroup.orgId})`, (err as any)?.message || err)
          } finally {
            processed += 1
          }
        }),
      )
      this.logger.log(`(v2) GenAI enrichment progress: processed=${processed}/${servicesToEnrich.length}, ok=${succeeded}, failed=${failed}`)
    }

    const fallback = await this.backfillMissingServiceAiInsights(fromDateStr, toDateStr)
    this.logger.log(`(v2) GenAI enrichment finished: service_groups=${servicesToEnrich.length}, ok=${succeeded}, failed=${failed}`)
    this.logger.log(
      `(v2) GenAI fallback check finished: pending=${fallback.pending}, generated=${fallback.generated}, failed=${fallback.failed}`,
    )
    return {
      total: servicesToEnrich.length,
      succeeded,
      failed,
      expected: servicesToEnrich.length,
      fallback,
    }
  }

  /**
   * Targeted enrichment for a single org over last N days.
   * Generates AI insights, service RCA, and account RCA only for records missing insights.
   */
  async enrichMissingInsightsForOrg(orgId: number, from?: Date, to?: Date, days: number = 30) {
    let fromDate: Date
    let toDate: Date
    if (from && to) {
      fromDate = new Date(from)
      toDate = new Date(to)
      toDate.setHours(23, 59, 59, 999)
      this.logger.log(`(v2) Generating AI insights for org ${orgId} from ${fromDate.toISOString()} to ${toDate.toISOString()}...`)
    } else {
      this.logger.log(`(v2) Generating AI insights for org ${orgId} over last ${days} days...`)
      const now = new Date()
      toDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0))
      fromDate = new Date(toDate)
      fromDate.setUTCDate(toDate.getUTCDate() - days)
    }
    
    const fromDateStr = fromDate.toISOString().split('T')[0]
    const toDateStr = toDate.toISOString().split('T')[0]

    const servicesToEnrich = await this.prisma.$queryRawUnsafe(`
      SELECT
        i."orgId",
        CASE 
          WHEN COUNT(DISTINCT i.provider) = 1 THEN MIN(i.provider::text)::text 
          ELSE 'MULTI' 
        END AS provider,
        INITCAP(cdbs."serviceName") AS "serviceName",
        cdbs.date,
        ROUND(SUM("averageInUsd")::numeric, 2) AS "averageInUsd",
        ROUND(SUM("actualCostInUsd")::numeric, 2) AS "actualCostInUsd",
        ROUND(SUM("impactCost")::numeric, 2) AS "impactCost",
        ROUND(
          CASE 
            WHEN SUM("averageInUsd") > 0 
            THEN ((SUM("actualCostInUsd") - SUM("averageInUsd")) / SUM("averageInUsd")) * 100
            ELSE NULL
          END::numeric, 2
        ) AS "impactPercent",
        CASE
          WHEN SUM("averageInUsd") IS NULL OR SUM("averageInUsd") = 0 THEN 'Low'
          WHEN ABS(SUM("impactCost") / NULLIF(SUM("averageInUsd"), 0)) >= 0.30 THEN 'High'
          WHEN ABS(SUM("impactCost") / NULLIF(SUM("averageInUsd"), 0)) >= 0.20 THEN 'Medium'
          ELSE 'Low'
        END AS "severity",
        (
          SELECT u."usageUnit"
          FROM (
            SELECT "usageUnit", SUM("actualCostInUsd") AS cost_sum
            FROM cloud_provider_driver.cost_daily_by_service u
            JOIN cloud_provider_driver.integration su ON su.id = u."integrationId"
            WHERE su."orgId" = i."orgId"
              AND u.date >= '${fromDateStr}'::date
              AND u.date <= '${toDateStr}'::date
              AND u."serviceName" = cdbs."serviceName"
              AND u."usageUnit" IS NOT NULL
            GROUP BY "usageUnit"
            ORDER BY cost_sum DESC NULLS LAST
            LIMIT 1
          ) u
        ) AS "usageUnit",
        ROUND(SUM("averageUsage")::numeric, 6) AS "averageUsage",
        ROUND(SUM("usageImpact")::numeric, 6) AS "usageImpact",
        ROUND(
          CASE 
            WHEN SUM("averageUsage") > 0 
            THEN ((SUM("usageImpact")) / NULLIF(SUM("averageUsage"), 0)) * 100
            ELSE NULL
          END::numeric, 2
        ) AS "usageImpactPercent",
        (
          SELECT json_agg(row_to_json(b) ORDER BY ABS(b."impactCost") DESC) AS breakdown
          FROM (
            SELECT
              sub."integrationId",
              (SELECT ii."name" FROM cloud_provider_driver.integration ii WHERE ii.id = sub."integrationId") AS "integrationName",
              ROUND(SUM(sub."averageInUsd")::numeric, 2) AS "averageInUsd",
              ROUND(SUM(sub."actualCostInUsd")::numeric, 2) AS "actualCostInUsd",
              ROUND(SUM(sub."impactCost")::numeric, 2) AS "impactCost",
              ROUND(
                CASE WHEN SUM(sub."averageInUsd") > 0 
                     THEN ((SUM(sub."actualCostInUsd") - SUM(sub."averageInUsd")) / SUM(sub."averageInUsd")) * 100
                     ELSE NULL END::numeric, 2) AS "impactPercent"
            FROM cloud_provider_driver.cost_daily_by_service sub
            JOIN cloud_provider_driver.integration isub ON isub.id = sub."integrationId"
            WHERE isub."orgId" = i."orgId"
              AND sub.date >= '${fromDateStr}'::date
              AND sub.date <= '${toDateStr}'::date
              AND lower(sub."serviceName") = lower(cdbs."serviceName")
              AND sub."isAnomaly" = true
            GROUP BY sub."integrationId"
          ) b
        ) AS breakdown
      FROM cloud_provider_driver.cost_daily_by_service cdbs
      JOIN cloud_provider_driver.integration i ON i.id = cdbs."integrationId"
      WHERE i."orgId" = ${orgId}
        AND cdbs.date >= '${fromDateStr}'::date
        AND cdbs.date <= '${toDateStr}'::date
        AND cdbs."isAnomaly" = true
        AND (cdbs."aiInsights" IS NULL OR NOT (cdbs."aiInsights" ? 'serviceRca'))
      GROUP BY i."orgId", cdbs."serviceName", cdbs.date
      ORDER BY SUM(cdbs."impactCost") DESC
    `) as any[]

    const genAiUrl = process.env.GENAI_INSIGHTS_URL || 'https://genai-insights-prod.cloudverse.ai/generate_insights'
    const headers = { 'Content-Type': 'application/json' }

    let processed = 0
    let succeeded = 0
    let failed = 0

    for (const serviceGroup of servicesToEnrich) {
      try {
        const breakdown = Array.isArray(serviceGroup.breakdown) ? serviceGroup.breakdown : []
        const isPositiveAnomaly = (serviceGroup.impactCost || 0) >= 0
        const anomalyDirection = isPositiveAnomaly ? 'increase' : 'decrease'
        const payload = {
          provider: serviceGroup.provider,
          serviceName: serviceGroup.serviceName,
          averageInUsd: serviceGroup.averageInUsd,
          actualCostInUsd: serviceGroup.actualCostInUsd,
          impactCost: serviceGroup.impactCost,
          impactPercent: serviceGroup.impactPercent,
          severity: serviceGroup.severity,
          // Explicit anomaly type for AI to understand the context
          anomalyType: isPositiveAnomaly ? 'positive' : 'negative',
          anomalyDirection: anomalyDirection,
          // Clear instruction for AI on what type of insights to generate
          insightType: isPositiveAnomaly ? 'optimization' : 'investigation',
          description: `${serviceGroup.serviceName} service-level ${isPositiveAnomaly ? 'COST INCREASE' : 'COST DECREASE'} anomaly with ${Math.abs(serviceGroup.impactPercent || 0).toFixed(2)}% ${anomalyDirection} ($${Math.abs(serviceGroup.impactCost || 0).toFixed(2)}) across ${breakdown.length} account(s). ${isPositiveAnomaly ? 'Recommend cost optimization actions.' : 'Investigate the cause of this cost reduction and identify if it can be replicated to other services.'}`,
          date: new Date(serviceGroup.date).toISOString(),
          usageUnit: serviceGroup.usageUnit,
          averageUsage: serviceGroup.averageUsage,
          usageImpact: serviceGroup.usageImpact,
          usageImpactPercent: serviceGroup.usageImpactPercent,
          breakdown: breakdown.map((b: any) => ({
            integrationId: b.integrationId,
            integrationName: b.integrationName,
            averageInUsd: b.averageInUsd,
            actualCostInUsd: b.actualCostInUsd,
            impactCost: b.impactCost,
            impactPercent: b.impactPercent,
          })),
        }

        // Save insights to highest impact account
        let attempt = 0
        let saved = false
        while (attempt < 3 && !saved) {
          try {
            const response = await HttpUtils.postJson(genAiUrl, { data: payload }, headers)

            const target = breakdown.length > 0 ? breakdown[0] : null
            if (target && target.integrationId) {
              await this.costDailyService.upsertServiceAnomalyInsights(serviceGroup.orgId, {
                integrationId: Number(target.integrationId),
                serviceName: serviceGroup.serviceName,
                date: new Date(serviceGroup.date),
                insights: response,
              })

              // Generate RCA with retries
              try {
                await this.generateRcaInsightsForService(serviceGroup, breakdown)
              } catch {}

              try {
                await this.generateAccountLevelRcaForService(serviceGroup, breakdown)
              } catch {}
            }
            saved = true
            succeeded += 1
          } catch (e) {
            attempt += 1
            if (attempt >= 3) throw e
            await new Promise((r) => setTimeout(r, 1000 * attempt))
          }
        }
      } catch (err) {
        failed += 1
        this.logger.warn(`(v2) Failed targeted GenAI for service ${serviceGroup.provider}:${serviceGroup.serviceName} (org ${orgId})`, (err as any)?.message || err)
      } finally {
        processed += 1
      }
    }

    const fallback = await this.backfillMissingServiceAiInsights(fromDateStr, toDateStr, orgId)
    this.logger.log(`(v2) Targeted GenAI enrichment finished: org=${orgId}, total=${servicesToEnrich.length}, ok=${succeeded}, failed=${failed}`)
    this.logger.log(
      `(v2) Targeted GenAI fallback check finished: org=${orgId}, pending=${fallback.pending}, generated=${fallback.generated}, failed=${fallback.failed}`,
    )
    return { total: servicesToEnrich.length, succeeded, failed, fallback }
  }

  private async resolveFallbackTargetIntegrationId(
    orgId: number,
    serviceName: string,
    date: Date,
  ): Promise<number | null> {
    const rows = await this.prisma.$queryRaw<Array<{ integrationId: number }>>`
      SELECT c."integrationId" AS "integrationId"
      FROM cloud_provider_driver.cost_daily_by_service c
      JOIN cloud_provider_driver.integration i ON i.id = c."integrationId"
      WHERE i."orgId" = ${orgId}
        AND lower(c."serviceName") = lower(${serviceName})
        AND c.date::date = ${date}::date
        AND c."integrationId" IS NOT NULL
      ORDER BY ABS(c."impactCost") DESC NULLS LAST, c."actualCostInUsd" DESC NULLS LAST
      LIMIT 1
    `
    return rows[0]?.integrationId ?? null
  }

  private async backfillMissingServiceAiInsights(
    fromDateStr: string,
    toDateStr: string,
    orgId?: number,
  ): Promise<{ pending: number; generated: number; failed: number }> {
    const orgFilter = orgId ? ` AND i."orgId" = ${orgId} ` : ''
    const pendingGroups = (await this.prisma.$queryRawUnsafe(`
      SELECT
        i."orgId",
        CASE
          WHEN COUNT(DISTINCT i.provider) = 1 THEN MIN(i.provider::text)::text
          ELSE 'MULTI'
        END AS provider,
        INITCAP(cdbs."serviceName") AS "serviceName",
        cdbs.date,
        ROUND(SUM(cdbs."averageInUsd")::numeric, 2) AS "averageInUsd",
        ROUND(SUM(cdbs."actualCostInUsd")::numeric, 2) AS "actualCostInUsd",
        ROUND(SUM(cdbs."impactCost")::numeric, 2) AS "impactCost",
        ROUND(
          CASE
            WHEN SUM(cdbs."averageInUsd") > 0
            THEN ((SUM(cdbs."actualCostInUsd") - SUM(cdbs."averageInUsd")) / SUM(cdbs."averageInUsd")) * 100
            ELSE NULL
          END::numeric, 2
        ) AS "impactPercent",
        CASE
          WHEN SUM(cdbs."averageInUsd") IS NULL OR SUM(cdbs."averageInUsd") = 0 THEN 'Low'
          WHEN ABS(SUM(cdbs."impactCost") / NULLIF(SUM(cdbs."averageInUsd"), 0)) >= 0.30 THEN 'High'
          WHEN ABS(SUM(cdbs."impactCost") / NULLIF(SUM(cdbs."averageInUsd"), 0)) >= 0.20 THEN 'Medium'
          ELSE 'Low'
        END AS "severity",
        (
          SELECT u."usageUnit"
          FROM (
            SELECT "usageUnit", SUM("actualCostInUsd") AS cost_sum
            FROM cloud_provider_driver.cost_daily_by_service u
            JOIN cloud_provider_driver.integration su ON su.id = u."integrationId"
            WHERE su."orgId" = i."orgId"
              AND u.date::date = cdbs.date::date
              AND lower(u."serviceName") = lower(cdbs."serviceName")
              AND u."usageUnit" IS NOT NULL
            GROUP BY "usageUnit"
            ORDER BY cost_sum DESC NULLS LAST
            LIMIT 1
          ) u
        ) AS "usageUnit",
        ROUND(SUM(cdbs."averageUsage")::numeric, 6) AS "averageUsage",
        ROUND(SUM(cdbs."usageImpact")::numeric, 6) AS "usageImpact",
        ROUND(
          CASE
            WHEN SUM(cdbs."averageUsage") > 0
            THEN ((SUM(cdbs."usageImpact")) / NULLIF(SUM(cdbs."averageUsage"), 0)) * 100
            ELSE NULL
          END::numeric, 2
        ) AS "usageImpactPercent",
        (
          SELECT json_agg(row_to_json(b) ORDER BY ABS(b."impactCost") DESC) AS breakdown
          FROM (
            SELECT
              sub."integrationId",
              (SELECT ii."name" FROM cloud_provider_driver.integration ii WHERE ii.id = sub."integrationId") AS "integrationName",
              ROUND(SUM(sub."averageInUsd")::numeric, 2) AS "averageInUsd",
              ROUND(SUM(sub."actualCostInUsd")::numeric, 2) AS "actualCostInUsd",
              ROUND(SUM(sub."impactCost")::numeric, 2) AS "impactCost",
              ROUND(
                CASE
                  WHEN SUM(sub."averageInUsd") > 0
                  THEN ((SUM(sub."actualCostInUsd") - SUM(sub."averageInUsd")) / SUM(sub."averageInUsd")) * 100
                  ELSE NULL
                END::numeric, 2
              ) AS "impactPercent"
            FROM cloud_provider_driver.cost_daily_by_service sub
            JOIN cloud_provider_driver.integration isub ON isub.id = sub."integrationId"
            WHERE isub."orgId" = i."orgId"
              AND sub.date::date = cdbs.date::date
              AND lower(sub."serviceName") = lower(cdbs."serviceName")
              AND sub."isAnomaly" = true
            GROUP BY sub."integrationId"
          ) b
        ) AS breakdown
      FROM cloud_provider_driver.cost_daily_by_service cdbs
      JOIN cloud_provider_driver.integration i ON i.id = cdbs."integrationId"
      WHERE cdbs.date >= '${fromDateStr}'::date
        AND cdbs.date <= '${toDateStr}'::date
        AND cdbs."isAnomaly" = true
        ${orgFilter}
        AND (
          cdbs."aiInsights" IS NULL
          OR NOT (cdbs."aiInsights" ? 'insights')
          OR cdbs."aiInsights" -> 'insights' IS NULL
        )
      GROUP BY i."orgId", cdbs."serviceName", cdbs.date
      ORDER BY ABS(SUM(cdbs."impactCost")) DESC NULLS LAST
    `)) as any[]

    if (!pendingGroups.length) {
      return { pending: 0, generated: 0, failed: 0 }
    }

    const genAiUrl =
      process.env.GENAI_INSIGHTS_URL || 'https://genai-insights-prod.cloudverse.ai/generate_insights'
    const headers = { 'Content-Type': 'application/json' }
    let generated = 0
    let failed = 0

    for (const serviceGroup of pendingGroups) {
      const breakdown = Array.isArray(serviceGroup.breakdown) ? serviceGroup.breakdown : []
      const isPositiveAnomaly = (serviceGroup.impactCost || 0) >= 0
      const anomalyDirection = isPositiveAnomaly ? 'increase' : 'decrease'
      const payload = {
        provider: serviceGroup.provider,
        serviceName: serviceGroup.serviceName,
        averageInUsd: serviceGroup.averageInUsd,
        actualCostInUsd: serviceGroup.actualCostInUsd,
        impactCost: serviceGroup.impactCost,
        impactPercent: serviceGroup.impactPercent,
        severity: serviceGroup.severity,
        anomalyType: isPositiveAnomaly ? 'positive' : 'negative',
        anomalyDirection,
        insightType: isPositiveAnomaly ? 'optimization' : 'investigation',
        description: `${serviceGroup.serviceName} service-level ${isPositiveAnomaly ? 'COST INCREASE' : 'COST DECREASE'} anomaly with ${Math.abs(serviceGroup.impactPercent || 0).toFixed(2)}% ${anomalyDirection} ($${Math.abs(serviceGroup.impactCost || 0).toFixed(2)}) across ${breakdown.length} account(s). ${isPositiveAnomaly ? 'Recommend cost optimization actions.' : 'Investigate the cause of this cost reduction and identify if it can be replicated to other services.'}`,
        date: new Date(serviceGroup.date).toISOString(),
        usageUnit: serviceGroup.usageUnit,
        averageUsage: serviceGroup.averageUsage,
        usageImpact: serviceGroup.usageImpact,
        usageImpactPercent: serviceGroup.usageImpactPercent,
        breakdown: breakdown.map((b: any) => ({
          integrationId: b.integrationId,
          integrationName: b.integrationName,
          averageInUsd: b.averageInUsd,
          actualCostInUsd: b.actualCostInUsd,
          impactCost: b.impactCost,
          impactPercent: b.impactPercent,
        })),
      }

      try {
        const response = await HttpUtils.postJson(genAiUrl, { data: payload }, headers)
        let targetIntegrationId =
          breakdown.length > 0 && breakdown[0]?.integrationId
            ? Number(breakdown[0].integrationId)
            : null

        if (!targetIntegrationId) {
          targetIntegrationId = await this.resolveFallbackTargetIntegrationId(
            Number(serviceGroup.orgId),
            String(serviceGroup.serviceName),
            new Date(serviceGroup.date),
          )
        }

        if (!targetIntegrationId) {
          failed += 1
          this.logger.warn(
            `(v2) GenAI fallback skipped for ${serviceGroup.serviceName} (org ${serviceGroup.orgId}): no integration target found`,
          )
          continue
        }

        await this.costDailyService.upsertServiceAnomalyInsights(
          Number(serviceGroup.orgId),
          {
            integrationId: targetIntegrationId,
            serviceName: serviceGroup.serviceName,
            date: new Date(serviceGroup.date),
            insights: response,
          },
        )
        generated += 1
      } catch (error) {
        failed += 1
        this.logger.warn(
          `(v2) GenAI fallback failed for ${serviceGroup.provider}:${serviceGroup.serviceName} (org ${serviceGroup.orgId})`,
          (error as any)?.message || error,
        )
      }
    }

    return { pending: pendingGroups.length, generated, failed }
  }

  /**
   * Generate RCA insights for a service group by building resourceAnomalies payload
   * and calling the RCA endpoint, then saving the results
   */
  private async generateRcaInsightsForService(serviceGroup: any, breakdown: any[]): Promise<void> {
    try {
      // Build comprehensive service-level RCA payload with maximum information
      const serviceAnomalyPayload = {
        // Core service identification
        orgId: serviceGroup.orgId,
        serviceName: serviceGroup.serviceName,
        date: new Date(serviceGroup.date).toISOString(),
        provider: serviceGroup.provider,
        anomalyType: 'service-level', // Signal for service-level analysis
        
        // Aggregated service metrics
        serviceMetrics: {
          totalImpactCost: serviceGroup.impactCost,
          totalImpactPercent: serviceGroup.impactPercent,
          totalActualCost: serviceGroup.actualCostInUsd,
          totalAverageCost: serviceGroup.averageInUsd,
          severity: serviceGroup.severity,
          totalUsageImpact: serviceGroup.usageImpact,
          totalUsageImpactPercent: serviceGroup.usageImpactPercent,
          usageUnit: serviceGroup.usageUnit,
        },

        // Detailed account breakdown with all available metrics
        accountBreakdown: breakdown.map((account: any) => ({
          integrationId: account.integrationId,
          integrationName: account.integrationName,
          provider: account.provider || serviceGroup.provider,
          
          // Cost metrics
          impactCost: account.impactCost,
          impactPercent: account.impactPercent,
          actualCostInUsd: account.actualCostInUsd,
          averageInUsd: account.averageInUsd,
          severity: account.severity,
          
          // Usage metrics
          usageImpact: account.usageImpact,
          usageImpactPercent: account.usageImpactPercent,
          usageUnit: account.usageUnit,
          averageUsage: account.averageUsage,
          
          // Status information
          status: account.status,
          statusReason: account.statusReason,
          statusUpdatedAt: account.statusUpdatedAt,
          
          // Forecast metrics
          forecastImpact7dUsd: account.forecastImpact7dUsd,
          forecastImpact30dUsd: account.forecastImpact30dUsd,
          
          // Savings delivered
          savingsDelivered7dUsd: account.savingsDelivered7dUsd,
          savingsDelivered30dUsd: account.savingsDelivered30dUsd,
          
          // AI insights if available
          hasAiInsights: account.aiInsights ? true : false,
        })),

        // Statistical analysis context
        analysisContext: {
          totalAccounts: breakdown.length,
          accountsByProvider: breakdown.reduce((acc: any, b: any) => {
            const provider = b.provider || serviceGroup.provider
            acc[provider] = (acc[provider] || 0) + 1
            return acc
          }, {}),
          accountsBySeverity: {
            high: breakdown.filter((b: any) => b.severity === 'High').length,
            medium: breakdown.filter((b: any) => b.severity === 'Medium').length,
            low: breakdown.filter((b: any) => b.severity === 'Low').length,
          },
          accountsByStatus: breakdown.reduce((acc: any, b: any) => {
            const status = b.status || 'NEW'
            acc[status] = (acc[status] || 0) + 1
            return acc
          }, {}),
          costDistribution: {
            maxAccountImpact: Math.max(...breakdown.map((b: any) => b.impactCost || 0)),
            minAccountImpact: Math.min(...breakdown.map((b: any) => b.impactCost || 0)),
            averageImpactPerAccount: breakdown.length > 0 ? serviceGroup.impactCost / breakdown.length : 0,
            totalServiceImpactUsd: serviceGroup.impactCost,
          },
          usageMetrics: {
            totalUsageImpact: serviceGroup.usageImpact,
            averageUsageImpactPerAccount: breakdown.length > 0 ? 
              breakdown.reduce((sum: number, b: any) => sum + (b.usageImpact || 0), 0) / breakdown.length : 0,
            usageUnit: serviceGroup.usageUnit,
          }
        },

        // Rich contextual summary for GenAI
        contextualSummary: {
          serviceDescription: `${serviceGroup.serviceName} service showing anomalous behavior across ${breakdown.length} cloud account(s)`,
          impactSummary: `Total cost impact of ${Math.abs(serviceGroup.impactCost || 0).toFixed(2)} USD (${Math.abs(serviceGroup.impactPercent || 0).toFixed(2)}% ${(serviceGroup.impactCost || 0) >= 0 ? 'increase' : 'decrease'}) with ${serviceGroup.severity} severity`,
          accountsSummary: `Affecting ${breakdown.length} account(s): ${breakdown.map((b: any) => b.integrationName).join(', ')}`,
          topImpactAccounts: breakdown
            .sort((a: any, b: any) => Math.abs(b.impactCost || 0) - Math.abs(a.impactCost || 0))
            .slice(0, 3)
            .map((b: any) => `${b.integrationName}: $${b.impactCost?.toFixed(2) || 0} (${b.impactPercent?.toFixed(2) || 0}%)`),
          temporalContext: `Anomaly detected on ${new Date(serviceGroup.date).toLocaleDateString()} for organization ${serviceGroup.orgId}`,
        },

        // Main summary for RCA prompt
        summary: `Service-level cost anomaly analysis for ${serviceGroup.serviceName} (${serviceGroup.provider}) showing ${Math.abs(serviceGroup.impactPercent || 0).toFixed(2)}% cost ${(serviceGroup.impactCost || 0) >= 0 ? 'increase' : 'decrease'} ($${Math.abs(serviceGroup.impactCost || 0).toFixed(2)}) across ${breakdown.length} cloud account(s) with ${serviceGroup.severity.toLowerCase()} severity. This is an aggregated view requiring service-level root cause analysis considering multiple account interactions and service dependencies.`,
      }

              // Add comprehensive resource context with top 10 resources per account
        try {
          // Determine if we need positive or negative resources based on service anomaly type
          const resourceFilterSign = (serviceGroup.impactCost || 0) >= 0 ? 'positive' : 'negative'
          
          // Get top resources across all accounts for this service
          // Filter by impactCost sign: positive resources for positive anomalies, negative for negative
          const allResourcesData = await this.costDailyService.getResourceAnomalies(
            serviceGroup.orgId,
            new Date(serviceGroup.date),
            undefined, // Service-level: all identities
            serviceGroup.serviceName,
            serviceGroup.provider,
            20, // Top 20 resources for comprehensive analysis
            0,
            resourceFilterSign // Filter resources by impactCost sign
          )

          if (allResourcesData.totalCount > 0) {
            // Group resources by account for detailed breakdown
            const resourcesByAccount = allResourcesData.nodes.reduce((acc: any, resource: any) => {
              const accountId = resource.identity
              if (!acc[accountId]) {
                acc[accountId] = {
                  identity: accountId,
                  name: resource.identity,
                  resources: []
                }
              }
              acc[accountId].resources.push({
                resourceId: resource.resourceId,
                resourceName: resource.resourceName,
                resourceCategory: resource.resourceCategory,
                region: resource.region,
                zone: resource.zone,
                impactCost: resource.impactCost,
                impactPercent: resource.impactPercent,
                actualCostInUsd: resource.actualCostInUsd,
                averageInUsd: resource.averageInUsd,
                severity: resource.severity,
                usageQuantity: resource.usageQuantity,
                usageUnit: resource.usageUnit,
                usageImpact: resource.usageImpact,
                anomalyType: resource.anomalyType,
                description: resource.description,
                pricingModel: resource.pricingModel,
                productFamily: resource.productFamily,
              })
              return acc
            }, {})

            serviceAnomalyPayload['resourceContext'] = {
              totalResourcesAffected: allResourcesData.totalCount,
              
              // Service-level resource aggregation
              serviceResourceMetrics: {
                serviceImpactCost: allResourcesData.serviceImpactCost,
                serviceImpactPercent: allResourcesData.serviceImpactPercent,
                serviceSeverity: allResourcesData.serviceSeverity,
                serviceActualCost: allResourcesData.serviceActualCostInUsd,
                serviceUsageImpact: allResourcesData.serviceUsageImpact,
                serviceUsageImpactPercent: allResourcesData.serviceUsageImpactPercent,
                serviceUsageQuantity: allResourcesData.serviceUsageQuantity,
              },
              
              // Top 10 resources across all accounts (highest impact first)
              topResources: allResourcesData.nodes.slice(0, 10).map((resource: any) => ({
                identity: resource.identity,
                resourceId: resource.resourceId,
                resourceName: resource.resourceName,
                resourceCategory: resource.resourceCategory,
                region: resource.region,
                impactCost: resource.impactCost,
                impactPercent: resource.impactPercent,
                actualCostInUsd: resource.actualCostInUsd,
                severity: resource.severity,
                anomalyType: resource.anomalyType,
                description: resource.description,
                usageQuantity: resource.usageQuantity,
                usageUnit: resource.usageUnit,
              })),
              
              // Resources grouped by account for account-specific analysis
              resourcesByAccount: Object.values(resourcesByAccount).map((accountData: any) => ({
                identity: accountData.identity,
                name: accountData.name,
                resourceCount: accountData.resources.length,
                totalImpactCost: accountData.resources.reduce((sum: number, r: any) => sum + (r.impactCost || 0), 0),
                totalActualCost: accountData.resources.reduce((sum: number, r: any) => sum + (r.actualCostInUsd || 0), 0),
                topResources: accountData.resources.slice(0, 5), // Top 5 per account
                severityBreakdown: {
                  high: accountData.resources.filter((r: any) => r.severity === 'High').length,
                  medium: accountData.resources.filter((r: any) => r.severity === 'Medium').length,
                  low: accountData.resources.filter((r: any) => r.severity === 'Low').length,
                },
                anomalyTypes: {
                  new: accountData.resources.filter((r: any) => r.anomalyType === 'New').length,
                  existing: accountData.resources.filter((r: any) => r.anomalyType === 'Existing').length,
                }
              })),
              
              // Resource analytics for RCA context
              resourceAnalytics: {
                totalUniqueResources: allResourcesData.totalCount,
                resourcesByType: allResourcesData.nodes.reduce((acc: any, r: any) => {
                  const category = r.resourceCategory || 'Unknown'
                  acc[category] = (acc[category] || 0) + 1
                  return acc
                }, {}),
                resourcesByRegion: allResourcesData.nodes.reduce((acc: any, r: any) => {
                  const region = r.region || 'Unknown'
                  acc[region] = (acc[region] || 0) + 1
                  return acc
                }, {}),
                resourcesBySeverity: {
                  high: allResourcesData.nodes.filter((r: any) => r.severity === 'High').length,
                  medium: allResourcesData.nodes.filter((r: any) => r.severity === 'Medium').length,
                  low: allResourcesData.nodes.filter((r: any) => r.severity === 'Low').length,
                },
                avgImpactPerResource: allResourcesData.nodes.length > 0 ? 
                  allResourcesData.nodes.reduce((sum: number, r: any) => sum + (r.impactCost || 0), 0) / allResourcesData.nodes.length : 0,
              }
            }
          }
        } catch (resourceError) {
          this.logger.warn(`Could not fetch resource context for ${serviceGroup.serviceName}: ${resourceError.message}`)
          // Continue without resource context - service-level RCA can still be valuable
        }

      // Generate service-level RCA insights with retry
      let serviceRcaAttempt = 0
      let serviceRcaGenerated = false
      while (serviceRcaAttempt < 3 && !serviceRcaGenerated) {
        try {
          const rcaResponse = await this.costDailyService.generateResourceRcaInsightsAndSave({
            orgId: serviceGroup.orgId,
            date: new Date(serviceGroup.date),
            serviceName: serviceGroup.serviceName,
            resourceAnomalies: serviceAnomalyPayload, // Comprehensive service-level payload
            // Don't pass integrationId for service-level RCA (saves to all integrations)
          })

          if (rcaResponse) {
            const resourceCount = (serviceAnomalyPayload as any).resourceContext?.totalResourcesAffected || 0
            this.logger.log(`Generated comprehensive service-level RCA for ${serviceGroup.serviceName} (org ${serviceGroup.orgId}) covering ${breakdown.length} accounts with ${resourceCount} resources (attempt ${serviceRcaAttempt + 1})`)
            serviceRcaGenerated = true
          } else {
            throw new Error('Service RCA response was null or empty')
          }
        } catch (serviceRcaError) {
          serviceRcaAttempt += 1
          this.logger.warn(`Service RCA generation attempt ${serviceRcaAttempt} failed for ${serviceGroup.serviceName}:`, (serviceRcaError as any)?.message || serviceRcaError)
          if (serviceRcaAttempt >= 3) {
            this.logger.error(`All service RCA generation attempts failed for ${serviceGroup.serviceName} (org ${serviceGroup.orgId})`)
            throw serviceRcaError
          }
          await new Promise(resolve => setTimeout(resolve, 1500 * serviceRcaAttempt)) // Exponential backoff
        }
      }
    } catch (error) {
      this.logger.error(`Error generating service-level RCA for ${serviceGroup.serviceName}:`, error)
      throw error
    }
  }

  /**
   * Generate account-level RCA for each identity within a service group
   * This pre-generates accountRca for individual accounts during sync
   * Fetches ALL identities with anomalies for this service, not just those in breakdown
   */
  private async generateAccountLevelRcaForService(serviceGroup: any, breakdown: any[]): Promise<void> {
    try {
      const dateStr = new Date(serviceGroup.date).toISOString().split('T')[0]

      // Only identities that are flagged as service-level anomalies (isAnomaly = true)
      const allAccountsForService = await this.prisma.$queryRaw<any[]>`
        SELECT
          cdbs.identity,
          ROUND(SUM(cdbs."impactCost")::numeric, 2) AS "impactCost"
        FROM cloud_provider_driver.cost_daily_by_service cdbs
        JOIN cloud_provider_driver.integration i ON i.id = cdbs."integrationId"
        WHERE i."orgId" = ${serviceGroup.orgId}
          AND cdbs.date::date = ${dateStr}::date
          AND lower(cdbs."serviceName") = lower(${serviceGroup.serviceName})
          AND cdbs."isAnomaly" = true
          AND cdbs.identity IS NOT NULL
          ${(serviceGroup.impactCost || 0) >= 0
            ? Prisma.sql`AND cdbs."impactCost" > 0`
            : Prisma.sql`AND cdbs."impactCost" < 0`}
        GROUP BY cdbs.identity
        ORDER BY ${(serviceGroup.impactCost || 0) >= 0
          ? Prisma.sql`SUM(cdbs."impactCost") DESC`
          : Prisma.sql`SUM(cdbs."impactCost") ASC`}
      `

      this.logger.log(`Generating account-level RCA for ${allAccountsForService.length} anomaly accounts in ${serviceGroup.serviceName} (org ${serviceGroup.orgId})`)
      
      // Process each account (identity) individually for account-level RCA
      for (const account of allAccountsForService) {
        try {
          const identity = account.identity

          // Skip if accountRca already exists for this identity (anchor-row check)
          const existingAccountRca = await this.prisma.$queryRaw<{ exists: boolean }[]>`
            SELECT true AS exists
            FROM cloud_provider_driver.cost_daily_by_service ai
            JOIN cloud_provider_driver.integration iai ON iai.id = ai."integrationId"
            WHERE iai."orgId" = ${serviceGroup.orgId}
              AND lower(ai."serviceName") = lower(${serviceGroup.serviceName.trim()})
              AND ai.date >= ${new Date(`${dateStr}T00:00:00.000Z`)}
              AND ai.date < ${new Date(`${dateStr}T23:59:59.999Z`)}
              AND ai."aiInsights" IS NOT NULL
              AND (ai."aiInsights" -> 'accountRcaByIdentity') ? ${identity}
            LIMIT 1
          `

          if (existingAccountRca?.length) {
            this.logger.log(`Skipping account-level RCA for identity ${identity} - already exists`)
            continue
          }

          // Determine if we need positive or negative resources based on service anomaly type
          const accountResourceFilterSign = (serviceGroup.impactCost || 0) >= 0 ? 'positive' : 'negative'
          
          // Get resource anomalies for this specific account+service
          // Filter by impactCost sign: positive resources for positive anomalies, negative for negative
          const accountResourceAnomalies = await this.costDailyService.getResourceAnomalies(
            serviceGroup.orgId,
            new Date(serviceGroup.date),
            identity, // Specific identity for account-level analysis
            serviceGroup.serviceName,
            serviceGroup.provider,
            50, // Top 50 resources for comprehensive account analysis
            0,
            accountResourceFilterSign // Filter resources by impactCost sign
          )

          if (accountResourceAnomalies.totalCount > 0) {
            // Generate account-level RCA using the enhanced payload with retry
            let rcaAttempt = 0
            let rcaGenerated = false
            while (rcaAttempt < 3 && !rcaGenerated) {
              try {
                const accountRcaResponse = await this.costDailyService.generateResourceRcaInsightsAndSave({
                  orgId: serviceGroup.orgId,
                  date: new Date(serviceGroup.date),
                  serviceName: serviceGroup.serviceName,
                  resourceAnomalies: accountResourceAnomalies,
                  identity, // This triggers account-level RCA generation
                })

                if (accountRcaResponse) {
                  this.logger.log(`Generated account-level RCA for identity ${identity} in ${serviceGroup.serviceName} (attempt ${rcaAttempt + 1})`)
                  rcaGenerated = true
                } else {
                  throw new Error('RCA response was null or empty')
                }
              } catch (rcaError) {
                rcaAttempt += 1
                this.logger.warn(`Account RCA generation attempt ${rcaAttempt} failed for identity ${identity}:`, (rcaError as any)?.message || rcaError)
                if (rcaAttempt >= 3) {
                  this.logger.error(`All account RCA generation attempts failed for identity ${identity} in ${serviceGroup.serviceName}`)
                  break
                }
                await new Promise(resolve => setTimeout(resolve, 1500 * rcaAttempt)) // Exponential backoff
              }
            }
          } else {
            this.logger.warn(`No resource anomalies found for identity ${identity} in ${serviceGroup.serviceName} (${accountResourceAnomalies.totalCount} resources)`)
          }
        } catch (error) {
          this.logger.error(`Failed to generate account-level RCA for identity ${account?.identity} in ${serviceGroup.serviceName}:`, error.message)
          // Continue with other accounts even if one fails
        }
      }
      
      this.logger.log(`Completed account-level RCA generation for ${allAccountsForService.length} accounts in ${serviceGroup.serviceName} (org ${serviceGroup.orgId})`)
    } catch (error) {
      this.logger.error(`Error in generateAccountLevelRcaForService for ${serviceGroup.serviceName}:`, error.message)
      throw error
    }
  }
}
