import { PrismaService } from '@modules/prisma/prisma.service'
import { Prisma } from '@prisma/client'

// -- AWS EC2 Price Row Interface --
export interface AwsEc2PriceRow {
  instanceType: string
  Region: string
  OnDemandHour: number
  SpotMinPrice: number
  SpotAvgPrice: number
  reserved: any // JSONB
  savings: any // JSONB
}

// -- AWS EC2 Similar Instance Row Interface --
export interface AwsEc2SimilarRow {
  instanceType: string
  processorVCPUCount: number
  memorySizeInMB: number
  gpuName: string
  pricePerHour: number
  priceDiffPercent: number
}

// -- AWS EC2 Instance List Row Interface --
export interface AwsEc2InstanceListRow {
  InstanceType: string
  ProcessorVCPUCount: number
  MemorySizeInMB: number
  Processor: string
  PricePerHour: number
  OperatingSystem: string
}

/**
 * Replaces: GET /api/v2/aws/ec2/instances/{instanceType}
 * Returns pricing rows for an instance type across regions
 */
export async function queryAwsEc2Prices(
  prisma: PrismaService,
  params: {
    instanceType: string
    tenancy: string
    operatingSystem: string
    preInstalledSoftware: string
    bringYourOwnLicense: boolean
    regionId?: string
  },
): Promise<AwsEc2PriceRow[]> {
  const {
    instanceType,
    tenancy,
    operatingSystem,
    preInstalledSoftware,
    bringYourOwnLicense,
    regionId,
  } = params

  const regionFilter = regionId
    ? Prisma.sql`AND eawsp."region" = ${regionId}`
    : Prisma.empty

  const byolFilter = bringYourOwnLicense
    ? Prisma.sql`AND eawsp."bringYourOwnLicense" IS TRUE`
    : Prisma.sql`AND eawsp."bringYourOwnLicense" IS FALSE`

  return prisma.$queryRaw<AwsEc2PriceRow[]>(Prisma.sql`
    SELECT
      eawsp."instanceType",
      eawsp."region" AS "Region",
      COALESCE(eawsp."onDemandHour", 0) AS "OnDemandHour",
      COALESCE(eawsp."spotMinPrice", 0) AS "SpotMinPrice",
      COALESCE(eawsp."spotAvgPrice", 0) AS "SpotAvgPrice",
      eawsp."reserved",
      eawsp."savings"
    FROM cloud_provider_driver.export_aws_ec2_prices AS eawsp
    WHERE eawsp."instanceType" = ${instanceType}
      AND eawsp."tenancy" = ${tenancy}
      AND eawsp."operatingSystem" = ${operatingSystem}
      AND eawsp."preInstalledSoftware" = ${preInstalledSoftware}
      ${byolFilter}
      ${regionFilter}
    ORDER BY eawsp."region"
  `)
}

/**
 * Replaces: GET /api/v2/aws/ec2/instances/{instanceType}/similar
 * Finds instances with same vCPU/memory, ordered by price
 */
export async function queryAwsEc2SimilarInstances(
  prisma: PrismaService,
  params: {
    instanceType: string
    region: string
    tenancy: string
    operatingSystem: string
    preInstalledSoftware: string
    bringYourOwnLicense: boolean
    maxInstances: number
  },
): Promise<AwsEc2SimilarRow[]> {
  const {
    instanceType,
    region,
    tenancy,
    operatingSystem,
    preInstalledSoftware,
    bringYourOwnLicense,
    maxInstances,
  } = params

  const byolFilter = bringYourOwnLicense
    ? Prisma.sql`AND eawsp."bringYourOwnLicense" IS TRUE`
    : Prisma.sql`AND eawsp."bringYourOwnLicense" IS FALSE`

  // Use UNION to always include the current instance + top cheapest alternatives
  return prisma.$queryRaw<AwsEc2SimilarRow[]>(Prisma.sql`
    WITH base_instance AS (
      SELECT "processorVCPUCount", "memorySizeInMB"
      FROM cloud_provider_driver.export_aws_ec2_types
      WHERE "instanceType" = ${instanceType}
      LIMIT 1
    ),
    base_price AS (
      SELECT COALESCE("onDemandHour", 0) AS "basePrice"
      FROM cloud_provider_driver.export_aws_ec2_prices
      WHERE "instanceType" = ${instanceType}
        AND "region" = ${region}
        AND "tenancy" = ${tenancy}
        AND "operatingSystem" = ${operatingSystem}
        AND "preInstalledSoftware" = ${preInstalledSoftware}
        ${byolFilter}
      LIMIT 1
    ),
    similar_instances AS (
      SELECT
        eawst."instanceType",
        eawst."processorVCPUCount",
        eawst."memorySizeInMB",
        COALESCE(eawst."gpuName", '') AS "gpuName",
        COALESCE(eawsp."onDemandHour", 0) AS "pricePerHour",
        CASE WHEN bp."basePrice" > 0
          THEN ROUND(((COALESCE(eawsp."onDemandHour", 0) - bp."basePrice") / bp."basePrice" * 100)::numeric, 2)
          ELSE 0
        END AS "priceDiffPercent"
      FROM cloud_provider_driver.export_aws_ec2_types AS eawst
      CROSS JOIN base_instance bi
      CROSS JOIN base_price bp
      INNER JOIN cloud_provider_driver.export_aws_ec2_prices AS eawsp
        ON eawst."instanceType" = eawsp."instanceType"
        AND eawsp."region" = ${region}
        AND eawsp."tenancy" = ${tenancy}
        AND eawsp."operatingSystem" = ${operatingSystem}
        AND eawsp."preInstalledSoftware" = ${preInstalledSoftware}
        ${byolFilter}
      WHERE eawst."processorVCPUCount" = bi."processorVCPUCount"
        AND eawst."memorySizeInMB" = bi."memorySizeInMB"
        AND eawsp."onDemandHour" > 0
        AND eawst."instanceType" != ${instanceType}
      ORDER BY eawsp."onDemandHour" ASC
      LIMIT ${maxInstances}
    ),
    current_instance AS (
      SELECT
        eawst."instanceType",
        eawst."processorVCPUCount",
        eawst."memorySizeInMB",
        COALESCE(eawst."gpuName", '') AS "gpuName",
        COALESCE(eawsp."onDemandHour", 0) AS "pricePerHour",
        0::numeric AS "priceDiffPercent"
      FROM cloud_provider_driver.export_aws_ec2_types AS eawst
      INNER JOIN cloud_provider_driver.export_aws_ec2_prices AS eawsp
        ON eawst."instanceType" = eawsp."instanceType"
        AND eawsp."region" = ${region}
        AND eawsp."tenancy" = ${tenancy}
        AND eawsp."operatingSystem" = ${operatingSystem}
        AND eawsp."preInstalledSoftware" = ${preInstalledSoftware}
        ${byolFilter}
      WHERE eawst."instanceType" = ${instanceType}
      LIMIT 1
    )
    SELECT * FROM current_instance
    UNION ALL
    SELECT * FROM similar_instances
  `)
}

/**
 * Replaces: GET /api/v2/aws/ec2/instances (listing)
 * Returns all instances in a region with pricing for platform changes
 */
export async function queryAwsEc2InstancesByRegion(
  prisma: PrismaService,
  params: {
    region: string
    tenancy: string
    operatingSystem: string
    preInstalledSoftware: string
    bringYourOwnLicense: boolean
  },
): Promise<AwsEc2InstanceListRow[]> {
  const { region, tenancy, operatingSystem, preInstalledSoftware, bringYourOwnLicense } = params

  const byolFilter = bringYourOwnLicense
    ? Prisma.sql`AND eawsp."bringYourOwnLicense" IS TRUE`
    : Prisma.sql`AND eawsp."bringYourOwnLicense" IS FALSE`

  return prisma.$queryRaw<AwsEc2InstanceListRow[]>(Prisma.sql`
    SELECT
      eawst."instanceType" AS "InstanceType",
      eawst."processorVCPUCount" AS "ProcessorVCPUCount",
      eawst."memorySizeInMB" AS "MemorySizeInMB",
      COALESCE(eawst."processor", '') AS "Processor",
      COALESCE(eawsp."onDemandHour", 0) AS "PricePerHour",
      eawsp."operatingSystem" AS "OperatingSystem"
    FROM cloud_provider_driver.export_aws_ec2_types AS eawst
    LEFT JOIN cloud_provider_driver.export_aws_ec2_prices AS eawsp
      ON eawst."instanceType" = eawsp."instanceType"
      AND eawsp."region" = ${region}
      AND eawsp."tenancy" = ${tenancy}
      AND eawsp."operatingSystem" = ${operatingSystem}
      AND eawsp."preInstalledSoftware" = ${preInstalledSoftware}
      ${byolFilter}
    WHERE eawsp."onDemandHour" IS NOT NULL
    ORDER BY eawst."instanceType"
  `)
}

/**
 * Flattens JSONB reserved/savings fields from DB row into flat API-like object
 * Required by mapAwsPaymentTypeToField() and transformAwsEc2AdjustedPrices()
 */
export function flattenAwsEc2PriceRow(row: AwsEc2PriceRow): Record<string, any> {
  const result: Record<string, any> = {
    Region: row.Region,
    OnDemandHour: Number(row.OnDemandHour) || 0,
    SpotAvgPrice: Number(row.SpotAvgPrice) || 0,
    SpotMinPrice: Number(row.SpotMinPrice) || 0,
  }

  // Flatten reserved JSONB: { "1yr": { "standard": { "noUpfront": X, ... }, "convertible": { ... } }, "3yr": { ... } }
  if (row.reserved) {
    for (const term of ['1yr', '3yr']) {
      for (const offering of ['standard', 'convertible']) {
        const termData = row.reserved?.[term]?.[offering]
        if (!termData) continue
        const prefix = `Reserved${term}${capitalize(offering)}`
        if (termData.noUpfront !== undefined)
          result[`${prefix}NoUpfrontHour`] = parseFloat(termData.noUpfront) || 0
        if (termData.partialUpfront?.effectiveHour !== undefined)
          result[`${prefix}PartialUpfrontEffectiveHour`] = parseFloat(termData.partialUpfront.effectiveHour) || 0
        if (termData.allUpfront?.effectiveHour !== undefined)
          result[`${prefix}AllUpfrontEffectiveHour`] = parseFloat(termData.allUpfront.effectiveHour) || 0
      }
    }
  }

  // Flatten savings JSONB: { "compute": { "1yr": { "noUpfront": X, ... } }, "instance": { ... } }
  if (row.savings) {
    for (const planType of ['compute', 'instance']) {
      for (const term of ['1yr', '3yr']) {
        const termData = row.savings?.[planType]?.[term]
        if (!termData) continue
        const prefix = `Savings${capitalize(planType)}${term}`
        for (const upfront of ['noUpfront', 'partialUpfront', 'allUpfront']) {
          if (termData[upfront] !== undefined)
            result[`${prefix}${capitalize(upfront)}`] = parseFloat(termData[upfront]) || 0
        }
      }
    }
  }

  return result
}

/**
 * Replaces: fetchAllPricingData(CloudProvider.AWS, ...) in utils
 * Fetches pricing for multiple instance types from DB, returns flat price objects
 */
export async function fetchAwsEc2PricingDataFromDb(
  prisma: PrismaService,
  instanceTypes: string[],
  region: string,
  operatingSystem: string,
  tenancy: string = 'Shared',
  preInstalledSoftware: string = '',
  bringYourOwnLicense: boolean = false,
): Promise<Record<string, any[]>> {
  if (instanceTypes.length === 0) return {}

  const byolFilter = bringYourOwnLicense
    ? Prisma.sql`AND eawsp."bringYourOwnLicense" IS TRUE`
    : Prisma.sql`AND eawsp."bringYourOwnLicense" IS FALSE`

  const rows = await prisma.$queryRaw<AwsEc2PriceRow[]>(Prisma.sql`
    SELECT
      eawsp."instanceType",
      eawsp."region" AS "Region",
      COALESCE(eawsp."onDemandHour", 0) AS "OnDemandHour",
      COALESCE(eawsp."spotMinPrice", 0) AS "SpotMinPrice",
      COALESCE(eawsp."spotAvgPrice", 0) AS "SpotAvgPrice",
      eawsp."reserved",
      eawsp."savings"
    FROM cloud_provider_driver.export_aws_ec2_prices AS eawsp
    WHERE eawsp."instanceType" = ANY(${instanceTypes})
      AND eawsp."region" = ${region}
      AND eawsp."operatingSystem" = ${operatingSystem}
      AND eawsp."tenancy" = ${tenancy}
      AND eawsp."preInstalledSoftware" = ${preInstalledSoftware}
      ${byolFilter}
  `)

  return rows.reduce((acc, row) => {
    const flat = flattenAwsEc2PriceRow(row)
    if (!acc[row.instanceType]) acc[row.instanceType] = []
    acc[row.instanceType].push(flat)
    return acc
  }, {} as Record<string, any[]>)
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
