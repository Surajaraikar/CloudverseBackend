import { PrismaService } from '@modules/prisma/prisma.service'
import { Prisma } from '@prisma/client'

// -- GCP Compute Price Row Interface (PascalCase to match API/mapGcpPaymentTypeToField) --
export interface GcpComputePriceRow {
  instanceType: string
  Region: string
  OSandSoftware: string
  PriceOnDemand: number
  PriceCommit1Yr: number
  PriceCommit3Yr: number
  PriceSpot: number
  PriceSustainedDiscounts50: number
  PriceSustainedDiscounts75: number
  PriceSustainedDiscounts100: number
}

// -- GCP Compute Similar Instance Row Interface --
export interface GcpComputeSimilarRow {
  instanceType: string
  processorVCPUCount: number
  memorySizeInMB: number
  pricePerHour: number
  priceDiffPercent: number
}

// -- GCP Compute Instance List Row Interface --
export interface GcpComputeInstanceListRow {
  InstanceType: string
  ProcessorVCPUCount: number
  MemorySizeInMB: number
  Processor: string
  PricePerHour: number
  OSandSoftware: string
}

/**
 * Replaces: GET /api/v2/gcp/compute/instances/{instanceType}
 * Returns pricing rows with PascalCase aliases for compatibility with mapGcpPaymentTypeToField()
 * Sustained discounts computed from priceOnDemand (not stored separately in DB)
 */
export async function queryGcpComputePrices(
  prisma: PrismaService,
  params: {
    instanceType: string
    operatingSystem: string
    regionId?: string
  },
): Promise<GcpComputePriceRow[]> {
  const { instanceType, operatingSystem, regionId } = params

  const regionFilter = regionId
    ? Prisma.sql`AND egcpp."region" = ${regionId}`
    : Prisma.empty

  return prisma.$queryRaw<GcpComputePriceRow[]>(Prisma.sql`
    SELECT
      egcpp."instanceType",
      egcpp."region" AS "Region",
      egcpp."operatingSystem" AS "OSandSoftware",
      COALESCE(egcpp."priceOnDemand", 0) AS "PriceOnDemand",
      COALESCE(egcpp."priceCommit1Yr", 0) AS "PriceCommit1Yr",
      COALESCE(egcpp."priceCommit3Yr", 0) AS "PriceCommit3Yr",
      COALESCE(egcpp."priceSpot", 0) AS "PriceSpot",
      COALESCE(egcpp."priceOnDemand" * 0.5, 0) AS "PriceSustainedDiscounts50",
      COALESCE(egcpp."priceOnDemand" * 0.75, 0) AS "PriceSustainedDiscounts75",
      COALESCE(egcpp."priceOnDemand", 0) AS "PriceSustainedDiscounts100"
    FROM cloud_provider_driver.export_gcp_compute_prices AS egcpp
    WHERE egcpp."instanceType" = ${instanceType}
      AND egcpp."operatingSystem" = ${operatingSystem}
      ${regionFilter}
    ORDER BY egcpp."region"
  `)
}

/**
 * Replaces: GET /api/v2/gcp/compute/instances/{instanceType}/similar
 * Finds instances with same vCPU/memory, ordered by price
 */
export async function queryGcpComputeSimilarInstances(
  prisma: PrismaService,
  params: {
    instanceType: string
    region: string
    operatingSystem: string
    maxInstances: number
  },
): Promise<GcpComputeSimilarRow[]> {
  const { instanceType, region, operatingSystem, maxInstances } = params

  // Use UNION to always include the current instance + top cheapest alternatives
  return prisma.$queryRaw<GcpComputeSimilarRow[]>(Prisma.sql`
    WITH base_instance AS (
      SELECT "processorVCPUCount", "memorySizeInMB"
      FROM cloud_provider_driver.export_gcp_compute_types
      WHERE "instanceType" = ${instanceType}
      LIMIT 1
    ),
    base_price AS (
      SELECT COALESCE("priceOnDemand", 0) AS "basePrice"
      FROM cloud_provider_driver.export_gcp_compute_prices
      WHERE "instanceType" = ${instanceType}
        AND "region" = ${region}
        AND "operatingSystem" = ${operatingSystem}
      LIMIT 1
    ),
    similar_instances AS (
      SELECT
        egcpt."instanceType",
        egcpt."processorVCPUCount",
        egcpt."memorySizeInMB",
        COALESCE(egcpp."priceOnDemand", 0) AS "pricePerHour",
        CASE WHEN bp."basePrice" > 0
          THEN ROUND(((COALESCE(egcpp."priceOnDemand", 0) - bp."basePrice") / bp."basePrice" * 100)::numeric, 2)
          ELSE 0
        END AS "priceDiffPercent"
      FROM cloud_provider_driver.export_gcp_compute_types AS egcpt
      CROSS JOIN base_instance bi
      CROSS JOIN base_price bp
      INNER JOIN cloud_provider_driver.export_gcp_compute_prices AS egcpp
        ON egcpt."instanceType" = egcpp."instanceType"
        AND egcpp."region" = ${region}
        AND egcpp."operatingSystem" = ${operatingSystem}
      WHERE egcpt."processorVCPUCount" = bi."processorVCPUCount"
        AND egcpt."memorySizeInMB" = bi."memorySizeInMB"
        AND egcpp."priceOnDemand" > 0
        AND egcpt."instanceType" != ${instanceType}
      ORDER BY egcpp."priceOnDemand" ASC
      LIMIT ${maxInstances}
    ),
    current_instance AS (
      SELECT
        egcpt."instanceType",
        egcpt."processorVCPUCount",
        egcpt."memorySizeInMB",
        COALESCE(egcpp."priceOnDemand", 0) AS "pricePerHour",
        0::numeric AS "priceDiffPercent"
      FROM cloud_provider_driver.export_gcp_compute_types AS egcpt
      INNER JOIN cloud_provider_driver.export_gcp_compute_prices AS egcpp
        ON egcpt."instanceType" = egcpp."instanceType"
        AND egcpp."region" = ${region}
        AND egcpp."operatingSystem" = ${operatingSystem}
      WHERE egcpt."instanceType" = ${instanceType}
      LIMIT 1
    )
    SELECT * FROM current_instance
    UNION ALL
    SELECT * FROM similar_instances
  `)
}

/**
 * Replaces: GET /api/v2/gcp/compute/instances (listing)
 * Returns all instances in a region with pricing for platform changes
 */
export async function queryGcpComputeInstancesByRegion(
  prisma: PrismaService,
  params: {
    region: string
    operatingSystem: string
  },
): Promise<GcpComputeInstanceListRow[]> {
  const { region, operatingSystem } = params

  return prisma.$queryRaw<GcpComputeInstanceListRow[]>(Prisma.sql`
    SELECT
      egcpt."instanceType" AS "InstanceType",
      egcpt."processorVCPUCount" AS "ProcessorVCPUCount",
      egcpt."memorySizeInMB" AS "MemorySizeInMB",
      COALESCE(egcpt."processor", '') AS "Processor",
      COALESCE(egcpp."priceOnDemand", 0) AS "PricePerHour",
      egcpp."operatingSystem" AS "OSandSoftware"
    FROM cloud_provider_driver.export_gcp_compute_types AS egcpt
    LEFT JOIN cloud_provider_driver.export_gcp_compute_prices AS egcpp
      ON egcpt."instanceType" = egcpp."instanceType"
      AND egcpp."region" = ${region}
      AND egcpp."operatingSystem" = ${operatingSystem}
    WHERE egcpp."priceOnDemand" IS NOT NULL
    ORDER BY egcpt."instanceType"
  `)
}

/**
 * Replaces: fetchAllPricingData(CloudProvider.GCP, ...) in utils
 * Fetches pricing for multiple instance types from DB, returns PascalCase price objects
 */
export async function fetchGcpComputePricingDataFromDb(
  prisma: PrismaService,
  instanceTypes: string[],
  region: string,
  operatingSystem: string,
): Promise<Record<string, any[]>> {
  if (instanceTypes.length === 0) return {}

  const rows = await prisma.$queryRaw<GcpComputePriceRow[]>(Prisma.sql`
    SELECT
      egcpp."instanceType",
      egcpp."region" AS "Region",
      egcpp."operatingSystem" AS "OSandSoftware",
      COALESCE(egcpp."priceOnDemand", 0) AS "PriceOnDemand",
      COALESCE(egcpp."priceCommit1Yr", 0) AS "PriceCommit1Yr",
      COALESCE(egcpp."priceCommit3Yr", 0) AS "PriceCommit3Yr",
      COALESCE(egcpp."priceSpot", 0) AS "PriceSpot",
      COALESCE(egcpp."priceOnDemand" * 0.5, 0) AS "PriceSustainedDiscounts50",
      COALESCE(egcpp."priceOnDemand" * 0.75, 0) AS "PriceSustainedDiscounts75",
      COALESCE(egcpp."priceOnDemand", 0) AS "PriceSustainedDiscounts100"
    FROM cloud_provider_driver.export_gcp_compute_prices AS egcpp
    WHERE egcpp."instanceType" = ANY(${instanceTypes})
      AND egcpp."region" = ${region}
      AND egcpp."operatingSystem" = ${operatingSystem}
  `)

  return rows.reduce((acc, row) => {
    if (!acc[row.instanceType]) acc[row.instanceType] = []
    acc[row.instanceType].push(row)
    return acc
  }, {} as Record<string, any[]>)
}
