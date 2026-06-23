import { PrismaService } from '@modules/prisma/prisma.service'
import { Prisma } from '@prisma/client'

// -- AWS RDS Price Row Interface --
export interface AwsRdsPriceRow {
  instanceType: string
  Region: string
  OnDemandHour: number
  reserved: any // JSONB
}

// -- AWS RDS Instance List Row Interface --
export interface AwsRdsInstanceListRow {
  InstanceType: string
  ProcessorVCPUCount: number
  MemorySizeInMB: number
  Processor: string
  PricePerHour: number
}

/**
 * Replaces: GET /api/v2/aws/rds/instances/{instanceType}
 * Returns pricing rows for an RDS instance type across regions
 */
export async function queryAwsRdsPrices(
  prisma: PrismaService,
  params: {
    instanceType: string
    databaseEngine: string
    licenseModel: string
    deploymentOption: string
    regionId?: string
  },
): Promise<AwsRdsPriceRow[]> {
  const { instanceType, databaseEngine, licenseModel, deploymentOption, regionId } = params

  const regionFilter = regionId
    ? Prisma.sql`AND eardsp."region" = ${regionId}`
    : Prisma.empty

  return prisma.$queryRaw<AwsRdsPriceRow[]>(Prisma.sql`
    SELECT
      eardsp."instanceType",
      eardsp."region" AS "Region",
      COALESCE(eardsp."onDemandHour", 0) AS "OnDemandHour",
      eardsp."reserved"
    FROM cloud_provider_driver.export_aws_rds_prices AS eardsp
    WHERE eardsp."instanceType" = ${instanceType}
      AND eardsp."databaseEngine" = ${databaseEngine}
      AND eardsp."licenseModel" = ${licenseModel}
      AND eardsp."deploymentOption" = ${deploymentOption}
      ${regionFilter}
    ORDER BY eardsp."region"
  `)
}

/**
 * Replaces: GET /api/v2/aws/rds/instances (listing)
 * Returns all instances in a region with pricing for platform changes
 */
export async function queryAwsRdsInstancesByRegion(
  prisma: PrismaService,
  params: {
    region: string
    databaseEngine: string
    licenseModel: string
    deploymentOption: string
  },
): Promise<AwsRdsInstanceListRow[]> {
  const { region, databaseEngine, licenseModel, deploymentOption } = params

  return prisma.$queryRaw<AwsRdsInstanceListRow[]>(Prisma.sql`
    SELECT
      eardst."instanceType" AS "InstanceType",
      eardst."processorVCPUCount" AS "ProcessorVCPUCount",
      eardst."memorySizeInMB" AS "MemorySizeInMB",
      COALESCE(eardst."processor", '') AS "Processor",
      COALESCE(eardsp."onDemandHour", 0) AS "PricePerHour"
    FROM cloud_provider_driver.export_aws_rds_types AS eardst
    LEFT JOIN cloud_provider_driver.export_aws_rds_prices AS eardsp
      ON eardst."instanceType" = eardsp."instanceType"
      AND eardsp."region" = ${region}
      AND eardsp."databaseEngine" = ${databaseEngine}
      AND eardsp."licenseModel" = ${licenseModel}
      AND eardsp."deploymentOption" = ${deploymentOption}
    WHERE eardsp."onDemandHour" IS NOT NULL
    ORDER BY eardst."instanceType"
  `)
}

/**
 * Replaces: fetchAwsRdsPricingData() in utils
 * Fetches pricing for multiple instance types in a single query
 */
export async function fetchAwsRdsPricingDataFromDb(
  prisma: PrismaService,
  instanceTypes: string[],
  region: string,
  databaseEngine: string,
  licenseModel: string,
  deploymentOption: string,
): Promise<Record<string, any[]>> {
  if (instanceTypes.length === 0) return {}

  const rows = await prisma.$queryRaw<AwsRdsPriceRow[]>(Prisma.sql`
    SELECT
      eardsp."instanceType",
      eardsp."region" AS "Region",
      COALESCE(eardsp."onDemandHour", 0) AS "OnDemandHour",
      eardsp."reserved"
    FROM cloud_provider_driver.export_aws_rds_prices AS eardsp
    WHERE eardsp."instanceType" = ANY(${instanceTypes})
      AND eardsp."region" = ${region}
      AND eardsp."databaseEngine" = ${databaseEngine}
      AND eardsp."licenseModel" = ${licenseModel}
      AND eardsp."deploymentOption" = ${deploymentOption}
  `)

  // Group by instanceType and flatten each row
  return rows.reduce((acc, row) => {
    const flat = flattenAwsRdsPriceRow(row)
    if (!acc[row.instanceType]) acc[row.instanceType] = []
    acc[row.instanceType].push(flat)
    return acc
  }, {} as Record<string, any[]>)
}

/**
 * Flattens JSONB reserved fields from DB row into flat API-like object
 * RDS only has standard offerings (no convertible, no savings plans)
 */
export function flattenAwsRdsPriceRow(row: AwsRdsPriceRow): Record<string, any> {
  const result: Record<string, any> = {
    Region: row.Region,
    OnDemandHour: Number(row.OnDemandHour) || 0,
  }

  if (row.reserved) {
    for (const term of ['1yr', '3yr']) {
      const standard = row.reserved?.[term]?.standard
      if (!standard) continue
      const prefix = `Reserved${term}Standard`
      if (standard.noUpfront !== undefined)
        result[`${prefix}NoUpfrontHour`] = parseFloat(standard.noUpfront) || 0
      if (standard.partialUpfront?.effectiveHour !== undefined)
        result[`${prefix}PartialUpfrontEffectiveHour`] = parseFloat(standard.partialUpfront.effectiveHour) || 0
      if (standard.allUpfront?.effectiveHour !== undefined)
        result[`${prefix}AllUpfrontEffectiveHour`] = parseFloat(standard.allUpfront.effectiveHour) || 0
    }
  }

  return result
}
