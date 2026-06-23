import { PrismaService } from '@modules/prisma/prisma.service'
import { Prisma } from '@prisma/client'

/**
 * Maps DTO/enum paymentType values to actual DB-stored values.
 * The DB stores 'pay-as-you-go' (from AZURE_PAYMENT_TYPE_MAP sync),
 * but DTO enum uses 'payasyougo' (SkuPaymentType.Payasyougo).
 */
const AZURE_PAYMENT_TYPE_DTO_TO_DB: Record<string, string> = {
  payasyougo: 'pay-as-you-go',
  Payasyougo: 'pay-as-you-go',
}

function mapAzurePaymentType(paymentType: string): string {
  return AZURE_PAYMENT_TYPE_DTO_TO_DB[paymentType] ?? paymentType
}

// -- Azure VM Price Row Interface --
export interface AzureVmPriceRow {
  vmName: string
  regionId: string
  regionName: string
  tier: string
  paymentType: string
  linuxPrice: number
  windowsPrice: number
  createdDateTime: Date
}

// -- Azure Similar VM Row Interface --
export interface AzureSimilarVmRow {
  name: string
  numberOfCores: number
  memoryInMB: number
  cpuDesc: string
  perfScore: number | null
  linuxPrice: number
  windowsPrice: number
  priceDiffPercent: number
}

/**
 * Replaces: GET /api/v1/price/{vmName}
 * Returns all pricing rows for a given vmName+tier, optionally filtered by paymentType/regionId
 */
export async function queryAzureVmPrices(
  prisma: PrismaService,
  params: {
    vmName: string
    tier: string
    paymentType?: string
    regionId?: string
  },
): Promise<AzureVmPriceRow[]> {
  const { vmName, tier, paymentType, regionId } = params

  const dbPaymentType = paymentType ? mapAzurePaymentType(paymentType) : null
  const paymentTypeFilter = dbPaymentType
    ? Prisma.sql`AND eazp."paymentType" = ${dbPaymentType}`
    : Prisma.empty
  const regionFilter = regionId
    ? Prisma.sql`AND eazp."regionId" = ${regionId}`
    : Prisma.empty

  return prisma.$queryRaw<AzureVmPriceRow[]>(Prisma.sql`
    SELECT
      eazp."vmName",
      eazp."regionId",
      eazp."regionName",
      eazp."tier",
      eazp."paymentType",
      COALESCE(eazp."linuxPrice", 0) AS "linuxPrice",
      COALESCE(eazp."windowsPrice", 0) AS "windowsPrice",
      eazp."createdDateTime"
    FROM cloud_provider_driver.export_azure_vm_prices AS eazp
    WHERE eazp."vmName" = ${vmName}
      AND eazp."tier" = ${tier}
      ${paymentTypeFilter}
      ${regionFilter}
    ORDER BY eazp."regionId"
  `)
}

/**
 * Replaces: GET /api/v1/similar_vms
 * Finds VMs with same cores/memory in same region+tier, calculates price diff.
 * Supports recommendationType filtering (Generic, Disk, Network, GPU)
 * to match CloudPrice API behavior.
 */
export async function queryAzureSimilarVms(
  prisma: PrismaService,
  params: {
    vmName: string
    regionId: string
    tier: string
    paymentType: string
    numSimilarVms: number
    recommendationType?: string
  },
): Promise<AzureSimilarVmRow[]> {
  const { vmName, regionId, tier, numSimilarVms, recommendationType } = params
  const dbPaymentType = mapAzurePaymentType(params.paymentType)

  // Build recommendation type filter to match CloudPrice API behavior
  const recTypeFilter = buildRecommendationTypeFilter(recommendationType)

  const halfLimit = Math.floor(numSimilarVms / 2)

  // Get cheaper + current VM + more expensive, centered around current price
  return prisma.$queryRaw<AzureSimilarVmRow[]>(Prisma.sql`
    WITH base_price AS (
      SELECT COALESCE("linuxPrice", 0) AS "baseLinuxPrice"
      FROM cloud_provider_driver.export_azure_vm_prices
      WHERE "vmName" = ${vmName}
        AND "regionId" = ${regionId}
        AND "tier" = ${tier}
        AND "paymentType" = ${dbPaymentType}
      LIMIT 1
    ),
    base_vm AS (
      SELECT "numberOfCores", "memoryInMB"
      FROM cloud_provider_driver.export_azure_vm_types
      WHERE "vmName" = ${vmName}
      LIMIT 1
    ),
    all_similar AS (
      SELECT
        eavt."vmName" AS "name",
        eavt."numberOfCores",
        eavt."memoryInMB",
        COALESCE(eavt."cpuArchitecture", '') AS "cpuDesc",
        eavt."perfScore",
        COALESCE(eazp."linuxPrice", 0) AS "linuxPrice",
        COALESCE(eazp."windowsPrice", 0) AS "windowsPrice",
        CASE WHEN bp."baseLinuxPrice" > 0
          THEN ROUND(((COALESCE(eazp."linuxPrice", 0) - bp."baseLinuxPrice") / bp."baseLinuxPrice" * 100)::numeric, 2)
          ELSE 0
        END AS "priceDiffPercent"
      FROM cloud_provider_driver.export_azure_vm_types AS eavt
      CROSS JOIN base_vm bv
      CROSS JOIN base_price bp
      INNER JOIN cloud_provider_driver.export_azure_vm_prices AS eazp
        ON eavt."vmName" = eazp."vmName"
        AND eazp."regionId" = ${regionId}
        AND eazp."tier" = ${tier}
        AND eazp."paymentType" = ${dbPaymentType}
      WHERE eavt."numberOfCores" = bv."numberOfCores"
        AND eavt."memoryInMB" = bv."memoryInMB"
        AND eazp."linuxPrice" > 0
        ${recTypeFilter}
    ),
    cheaper AS (
      SELECT * FROM all_similar
      WHERE "linuxPrice" < (SELECT "baseLinuxPrice" FROM base_price)
      ORDER BY "linuxPrice" DESC
      LIMIT ${halfLimit}
    ),
    current_vm AS (
      SELECT * FROM all_similar WHERE "name" = ${vmName} LIMIT 1
    ),
    more_expensive AS (
      SELECT * FROM all_similar
      WHERE "linuxPrice" > (SELECT "baseLinuxPrice" FROM base_price)
      ORDER BY "linuxPrice" ASC
      LIMIT ${halfLimit}
    )
    SELECT * FROM cheaper
    UNION ALL
    SELECT * FROM current_vm
    UNION ALL
    SELECT * FROM more_expensive
    ORDER BY "linuxPrice" ASC
  `)
}

/**
 * Builds SQL filter fragment for Azure VM recommendation types.
 * Matches CloudPrice API /similar_vms?recommendation_type= behavior.
 */
function buildRecommendationTypeFilter(recommendationType?: string): Prisma.Sql {
  switch (recommendationType) {
    case 'GPU':
      return Prisma.sql`AND COALESCE(eavt."gpus", 0) > 0`
    case 'Network':
      return Prisma.sql`AND eavt."acceleratedNet" IS TRUE`
    case 'Disk':
      return Prisma.sql`AND COALESCE(eavt."combinedIOPS", 0) > 0`
    case 'Generic':
    default:
      return Prisma.empty
  }
}
