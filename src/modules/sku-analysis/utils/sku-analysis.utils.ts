import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import {
  AwsRdsDatabaseEngine,
  AwsRdsDeploymentOption,
} from '../constants/sku-analysis.constant'
import { Prisma } from '@prisma/client'
import { ObjectUtils } from '@utils'
import {
  AwsEc2OperatingSystems,
  AwsRegionMapping,
  AzureRegionMapping,
  GcpComputeOperatingSystems,
  GcpRegionMapping,
  regionMapping,
  regionMappingAcrossProvider,
  VM_TIER_MAP,
} from '../constants/sku-analysis.constant'
import {
  SkuAwsEc2PlatformChangesDto,
  SkuGcpComputePlatformChangesDto,
  SkuAzureVmPlatformChangesDto,
} from '../dto/sku-platform-changes.dto'
import {
  SkuAwsEc2ProviderChangesDto,
  SkuGcpComputeProviderChangesDto,
  SkuAzureVmProviderChangesDto,
} from '../dto/sku-provider-changes.dto'
import {
  SkuAwsEc2RegionChangesDto,
  SkuGcpComputeRegionChangesDto,
  SkuAzureVmRegionChangesDto,
} from '../dto/sku-region-changes.dto'
import { SkuExplorerFilter, SkuExplorerOrderBy } from '../dto/sku-explorer.dto'
import { InstanceSpec } from '../entities/sku-analysis.details.entity'
import {
  SkuDatabaseEngine,
  SkuDeploymentOption,
  SkuOperatingSystem,
  SkuPaymentType,
  SkuServiceType,
  SkuTenancy,
  SkuTier,
  SkuTimeOption,
  VmTierStatus,
} from '../enums/sku-analysis.enums'

export function buildSkuExplorerFilterQuery(
  provider: CloudProvider,
  filter: SkuExplorerFilter,
): Prisma.Sql {
  if (provider === CloudProvider.AWS) {
    const searchFilter = filter?.search
      ? Prisma.sql([
          `AND (
            rd.variant ->> 'InstanceType' ILIKE '%${filter.search}%' OR
            rd."name" ILIKE '%${filter.search}%'
          )`,
        ])
      : Prisma.empty

    const regionFilter = filter?.region
      ? Prisma.sql([`AND rd."regionId" IN ('${filter.region.join(`','`)}')`])
      : Prisma.empty

    const tenancyFilter = Prisma.sql([
      `AND eawsp."tenancy" = '${
        SkuTenancy[filter?.tenancy] || SkuTenancy.Shared
      }'`,
    ])

    const { operatingSystem, preInstalledSoftware, bringYourOwnLicense } =
      AwsEc2OperatingSystems[filter?.operatingSystem] ||
      AwsEc2OperatingSystems.LINUX

    const operatingSystemFilter = Prisma.sql([
      `AND eawsp."operatingSystem" = '${operatingSystem}'`,
    ])

    const preInstalledSoftwareFilter = Prisma.sql([
      `AND eawsp."preInstalledSoftware" = '${preInstalledSoftware || ''}'`,
    ])

    const bringYourOwnLicenseFilter = Prisma.sql([
      `AND eawsp."bringYourOwnLicense" IS ${bringYourOwnLicense}`,
    ])

    const vCPUsFilter =
      filter?.vCPUs?.minValue || filter?.vCPUs?.maxValue
        ? Prisma.sql([
            `
          AND (
            ${
              filter.vCPUs.minValue
                ? `eawst."processorVCPUCount" >= ${filter.vCPUs.minValue}`
                : ''
            }
            ${filter.vCPUs.minValue && filter.vCPUs.maxValue ? 'AND' : ''}
            ${
              filter.vCPUs.maxValue
                ? `eawst."processorVCPUCount" <= ${filter.vCPUs.maxValue}`
                : ''
            }
          )
        `,
          ])
        : Prisma.empty

    const memoryFilter =
      filter?.memory?.minValue || filter?.memory?.maxValue
        ? Prisma.sql([
            `
          AND (
            ${
              filter.memory.minValue
                ? `(eawst."memorySizeInMB")::NUMERIC / 1024 >= ${filter.memory.minValue}`
                : ''
            }
            ${filter.memory.minValue && filter.memory.maxValue ? 'AND' : ''}
            ${
              filter.memory.maxValue
                ? `(eawst."memorySizeInMB")::NUMERIC / 1024 <= ${filter.memory.maxValue}`
                : ''
            }
          )
        `,
          ])
        : Prisma.empty

    return Prisma.sql`${searchFilter} ${regionFilter} ${tenancyFilter} ${operatingSystemFilter} ${preInstalledSoftwareFilter} ${bringYourOwnLicenseFilter} ${vCPUsFilter} ${memoryFilter}`
  }

  if (provider === CloudProvider.AZURE) {
    const searchFilter = filter?.search
      ? Prisma.sql([
          `AND (
            rd.variant -> 'vmHardwareInfo' ->> 'name' ILIKE '%${filter.search}%' OR
            rd."name" ILIKE '%${filter.search}%'
          )`,
        ])
      : Prisma.empty

    const regionFilter = filter?.region
      ? Prisma.sql([`AND rd."regionId" IN ('${filter.region.join(`','`)}')`])
      : Prisma.empty

    const tierFilter = Prisma.sql([
      `AND eazp."tier" = '${SkuTier[filter?.tier] || SkuTier.Standard}'`,
    ])

    const paymentType = filter?.paymentType ?? SkuPaymentType.Payasyougo
    const paymentTypeValue =
      paymentType === SkuPaymentType.Payasyougo
        ? 'pay-as-you-go' // Special case for Azure
        : SkuPaymentType[paymentType]
    const paymentTypeFilter = Prisma.sql([
      `AND eazp."paymentType" = '${paymentTypeValue}'`,
    ])

    const vCPUsFilter =
      filter?.vCPUs?.minValue || filter?.vCPUs?.maxValue
        ? Prisma.sql([
            `
          AND (
            ${
              filter.vCPUs.minValue
                ? `(rd.variant -> 'vmHardwareInfo' ->> 'numberOfCores')::INTEGER >= ${filter.vCPUs.minValue}`
                : ''
            }
            ${filter.vCPUs.minValue && filter.vCPUs.maxValue ? 'AND' : ''}
            ${
              filter.vCPUs.maxValue
                ? `(rd.variant -> 'vmHardwareInfo' ->> 'numberOfCores')::INTEGER <= ${filter.vCPUs.maxValue}`
                : ''
            }
          )
        `,
          ])
        : Prisma.empty

    const memoryFilter =
      filter?.memory?.minValue || filter?.memory?.maxValue
        ? Prisma.sql([
            `
          AND (
            ${
              filter.memory.minValue
                ? `(rd.variant -> 'vmHardwareInfo' ->> 'memoryInMB')::NUMERIC / 1024 >= ${filter.memory.minValue}`
                : ''
            }
            ${filter.memory.minValue && filter.memory.maxValue ? 'AND' : ''}
            ${
              filter.memory.maxValue
                ? `(rd.variant -> 'vmHardwareInfo' ->> 'memoryInMB')::NUMERIC / 1024 <= ${filter.memory.maxValue}`
                : ''
            }
          )
        `,
          ])
        : Prisma.empty

    return Prisma.sql`${searchFilter} ${regionFilter} ${tierFilter} ${paymentTypeFilter} ${vCPUsFilter} ${memoryFilter}`
  }

  if (provider === CloudProvider.GCP) {
    const searchFilter = filter?.search
      ? Prisma.sql([
          `AND (
            regexp_replace(rd.variant->>'machineType', '^.+\\/', '') ILIKE '%${filter.search}%' OR
            rd."name" ILIKE '%${filter.search}%'
          )`,
        ])
      : Prisma.empty

    const regionFilter = filter?.region
      ? Prisma.sql([`AND rd."regionId" IN ('${filter.region.join(`','`)}')`])
      : Prisma.empty

    const { operatingSystem } =
      GcpComputeOperatingSystems[filter?.operatingSystem] ||
      GcpComputeOperatingSystems.LINUX

    const operatingSystemFilter = Prisma.sql([
      `AND egcpp."operatingSystem" = '${operatingSystem}'`,
    ])

    const vCPUsFilter =
      filter?.vCPUs?.minValue || filter?.vCPUs?.maxValue
        ? Prisma.sql([
            `
          AND (
            ${
              filter.vCPUs.minValue
                ? `egcpt."processorVCPUCount" >= ${filter.vCPUs.minValue}`
                : ''
            }
            ${filter.vCPUs.minValue && filter.vCPUs.maxValue ? 'AND' : ''}
            ${
              filter.vCPUs.maxValue
                ? `egcpt."processorVCPUCount" <= ${filter.vCPUs.maxValue}`
                : ''
            }
          )
        `,
          ])
        : Prisma.empty

    const memoryFilter =
      filter?.memory?.minValue || filter?.memory?.maxValue
        ? Prisma.sql([
            `
          AND (
            ${
              filter.memory.minValue
                ? `(egcpt."memorySizeInMB")::NUMERIC / 1024 >= ${filter.memory.minValue}`
                : ''
            }
            ${filter.memory.minValue && filter.memory.maxValue ? 'AND' : ''}
            ${
              filter.memory.maxValue
                ? `(egcpt."memorySizeInMB")::NUMERIC / 1024 <= ${filter.memory.maxValue}`
                : ''
            }
          )
        `,
          ])
        : Prisma.empty

    return Prisma.sql`${searchFilter} ${regionFilter} ${operatingSystemFilter} ${vCPUsFilter} ${memoryFilter}`
  }

  return Prisma.empty
}

export function buildSkuAwsRdsFilterQuery(
  filter: SkuExplorerFilter,
): Prisma.Sql {
  const searchFilter = filter?.search
    ? Prisma.sql([
        `AND (
            rd.variant ->> 'DBInstanceClass' ILIKE '%${filter.search}%' OR
            rd."name" ILIKE '%${filter.search}%'
          )`,
      ])
    : Prisma.empty

  const regionFilter = filter?.region
    ? Prisma.sql([`AND rd."regionId" IN ('${filter.region.join(`','`)}')`])
    : Prisma.empty

  const vCPUsFilter =
    filter?.vCPUs?.minValue || filter?.vCPUs?.maxValue
      ? Prisma.sql([
          `
          AND (
            ${
              filter.vCPUs.minValue
                ? `eardst."processorVCPUCount" >= ${filter.vCPUs.minValue}`
                : ''
            }
            ${filter.vCPUs.minValue && filter.vCPUs.maxValue ? 'AND' : ''}
            ${
              filter.vCPUs.maxValue
                ? `eardst."processorVCPUCount" <= ${filter.vCPUs.maxValue}`
                : ''
            }
          )
        `,
        ])
      : Prisma.empty

  const memoryFilter =
    filter?.memory?.minValue || filter?.memory?.maxValue
      ? Prisma.sql([
          `
          AND (
            ${
              filter.memory.minValue
                ? `(eardst."memorySizeInMB")::NUMERIC / 1024 >= ${filter.memory.minValue}`
                : ''
            }
            ${filter.memory.minValue && filter.memory.maxValue ? 'AND' : ''}
            ${
              filter.memory.maxValue
                ? `(eardst."memorySizeInMB")::NUMERIC / 1024 <= ${filter.memory.maxValue}`
                : ''
            }
          )
        `,
        ])
      : Prisma.empty

  const { databaseEngine, databaseEdition, licenseModel } =
    AwsRdsDatabaseEngine[filter?.databaseEngine] ||
    AwsRdsDatabaseEngine.POSTGRESQL

  const databaseEngineFilter = databaseEngine
    ? Prisma.sql([`AND eardsp."databaseEngine" = '${databaseEngine}'`])
    : Prisma.empty

  const databaseEditionFilter = databaseEdition
    ? Prisma.sql([`AND eardsp."databaseEdition" = '${databaseEdition}'`])
    : Prisma.empty

  const licenseModelFilter = licenseModel
    ? Prisma.sql([`AND eardsp."licenseModel" = '${licenseModel}'`])
    : Prisma.empty

  const { value: deploymentOption } =
    AwsRdsDeploymentOption[filter?.deploymentOption] ||
    AwsRdsDeploymentOption[SkuDeploymentOption.SINGLE_AZ]

  const deploymentOptionFilter = deploymentOption
    ? Prisma.sql([`AND eardsp."deploymentOption" = '${deploymentOption}'`])
    : Prisma.empty

  return Prisma.sql`${searchFilter} ${regionFilter} ${vCPUsFilter} ${memoryFilter} ${databaseEngineFilter} ${databaseEditionFilter} ${licenseModelFilter} ${deploymentOptionFilter}`
}

export function buildSkuExplorerOrderByQuery(
  provider: CloudProvider,
  orderBy: SkuExplorerOrderBy,
): Prisma.Sql {
  if (ObjectUtils.isEmpty(orderBy)) return Prisma.empty

  const order = Object.entries(orderBy)
    .map(([field, value]) => {
      if (field === 'regionName') {
        field = 'regionId'
      }
      return `"${field}" ${value}`
    })
    .join(',')

  return Prisma.sql([`ORDER BY ${order}`])
}

export function buildSkuPricingColumnByPaymentType(
  provider: CloudProvider,
  paymentType: SkuPaymentType,
): Prisma.Sql {
  if (provider === CloudProvider.AWS) {
    switch (paymentType) {
      // Spot Instances
      case SkuPaymentType.Spot:
        return Prisma.sql`COALESCE(eawsp."spotAvgPrice", 0)`

      // Reserved Instances (1 year)
      case SkuPaymentType.Reserved1yrStandardNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'1yr'->'standard'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved1yrStandardPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'1yr'->'standard'->'partialUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved1yrStandardAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'1yr'->'standard'->'allUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved1yrConvertibleNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'1yr'->'convertible'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved1yrConvertiblePartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'1yr'->'convertible'->'partialUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved1yrConvertibleAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'1yr'->'convertible'->'allUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      // Reserved Instances (3 years)
      case SkuPaymentType.Reserved3yrStandardNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'3yr'->'standard'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved3yrStandardPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'3yr'->'standard'->'partialUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved3yrStandardAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'3yr'->'standard'->'allUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved3yrConvertibleNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'3yr'->'convertible'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved3yrConvertiblePartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'3yr'->'convertible'->'partialUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      case SkuPaymentType.Reserved3yrConvertibleAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."reserved"->'3yr'->'convertible'->'allUpfront'->>'effectiveHour', '')::NUMERIC, 0)`

      // Savings Plans (1 year)
      case SkuPaymentType.SavingsCompute1yrNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'compute'->'1yr'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsCompute1yrPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'compute'->'1yr'->>'partialUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsCompute1yrAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'compute'->'1yr'->>'allUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsInstance1yrNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'instance'->'1yr'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsInstance1yrPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'instance'->'1yr'->>'partialUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsInstance1yrAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'instance'->'1yr'->>'allUpfront', '')::NUMERIC, 0)`

      // Savings Plans (3 years)
      case SkuPaymentType.SavingsCompute3yrNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'compute'->'3yr'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsCompute3yrPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'compute'->'3yr'->>'partialUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsCompute3yrAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'compute'->'3yr'->>'allUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsInstance3yrNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'instance'->'3yr'->>'noUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsInstance3yrPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'instance'->'3yr'->>'partialUpfront', '')::NUMERIC, 0)`

      case SkuPaymentType.SavingsInstance3yrAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eawsp."savings"->'instance'->'3yr'->>'allUpfront', '')::NUMERIC, 0)`

      // On-Demand
      case SkuPaymentType.OnDemand:
      default:
        return Prisma.sql`COALESCE(eawsp."onDemandHour", 0)`
    }
  }

  if (provider === CloudProvider.GCP) {
    switch (paymentType) {
      case SkuPaymentType.SustainedDiscounts100:
        return Prisma.sql`COALESCE(egcpp."priceOnDemand" * 1, 0)`

      case SkuPaymentType.SustainedDiscounts75:
        return Prisma.sql`COALESCE(egcpp."priceOnDemand" * 0.75, 0)`

      case SkuPaymentType.SustainedDiscounts50:
        return Prisma.sql`COALESCE(egcpp."priceOnDemand" * 0.5, 0)`

      case SkuPaymentType.Commit1Yr:
        return Prisma.sql`COALESCE(egcpp."priceCommit1Yr", 0)`

      case SkuPaymentType.Commit3Yr:
        return Prisma.sql`COALESCE(egcpp."priceCommit3Yr", 0)`

      case SkuPaymentType.Spot:
        return Prisma.sql`COALESCE(egcpp."priceSpot", 0)`

      case SkuPaymentType.OnDemand:
      default:
        return Prisma.sql`COALESCE(egcpp."priceOnDemand", 0)`
    }
  }
}

export function applyTimeOptionMultiplier(
  priceColumn: Prisma.Sql,
  timeOption: SkuTimeOption,
): Prisma.Sql {
  switch (timeOption) {
    case SkuTimeOption.DAY:
      return Prisma.sql`${priceColumn} * 24` // Multiply hourly price by 24 for daily price

    case SkuTimeOption.MONTH:
      return Prisma.sql`${priceColumn} * 730` // Multiply hourly price by 730 for monthly price (approximate)

    case SkuTimeOption.YEAR:
      return Prisma.sql`${priceColumn} * 8760` // Multiply hourly price by 8760 for yearly price (24 * 365)

    case SkuTimeOption.HOUR:
    default:
      return priceColumn // No multiplier for hourly price
  }
}

export const calculatePrice = (hourlyPrice, timeOption) => {
  if (!hourlyPrice) return 0

  const multipliers = {
    DAY: 24,
    MONTH: 730,
    YEAR: 8760,
    HOUR: 1,
  }

  return hourlyPrice * (multipliers[timeOption] || multipliers.HOUR)
}

export const mapAwsPaymentTypeToField = (
  data: ResponseData,
  paymentType: AWSPaymentType,
): number | null => {
  const fieldMap: Record<AWSPaymentType, string> = {
    OnDemand: 'OnDemandHour',
    Spot: 'SpotAvgPrice',
    Reserved1yrStandardNoUpfront: 'Reserved1yrStandardNoUpfrontHour',
    Reserved1yrStandardPartialUpfront:
      'Reserved1yrStandardPartialUpfrontEffectiveHour',
    Reserved1yrStandardAllUpfront: 'Reserved1yrStandardAllUpfrontEffectiveHour',
    Reserved3yrStandardNoUpfront: 'Reserved3yrStandardNoUpfrontHour',
    Reserved3yrStandardPartialUpfront:
      'Reserved3yrStandardPartialUpfrontEffectiveHour',
    Reserved3yrStandardAllUpfront: 'Reserved3yrStandardAllUpfrontEffectiveHour',
    Reserved1yrConvertibleNoUpfront: 'Reserved1yrConvertibleNoUpfrontHour',
    Reserved1yrConvertiblePartialUpfront:
      'Reserved1yrConvertiblePartialUpfrontEffectiveHour',
    Reserved1yrConvertibleAllUpfront:
      'Reserved1yrConvertibleAllUpfrontEffectiveHour',
    Reserved3yrConvertibleNoUpfront: 'Reserved3yrConvertibleNoUpfrontHour',
    Reserved3yrConvertiblePartialUpfront:
      'Reserved3yrConvertiblePartialUpfrontEffectiveHour',
    Reserved3yrConvertibleAllUpfront:
      'Reserved3yrConvertibleAllUpfrontEffectiveHour',
    SavingsCompute1yrNoUpfront: 'SavingsCompute1yrNoUpfront',
    SavingsCompute1yrPartialUpfront: 'SavingsCompute1yrPartialUpfront',
    SavingsCompute1yrAllUpfront: 'SavingsCompute1yrAllUpfront',
    SavingsCompute3yrNoUpfront: 'SavingsCompute3yrNoUpfront',
    SavingsCompute3yrPartialUpfront: 'SavingsCompute3yrPartialUpfront',
    SavingsCompute3yrAllUpfront: 'SavingsCompute3yrAllUpfront',
    SavingsInstance1yrNoUpfront: 'SavingsInstance1yrNoUpfront',
    SavingsInstance1yrPartialUpfront: 'SavingsInstance1yrPartialUpfront',
    SavingsInstance1yrAllUpfront: 'SavingsInstance1yrAllUpfront',
    SavingsInstance3yrNoUpfront: 'SavingsInstance3yrNoUpfront',
    SavingsInstance3yrPartialUpfront: 'SavingsInstance3yrPartialUpfront',
    SavingsInstance3yrAllUpfront: 'SavingsInstance3yrAllUpfront',
  }

  const field = fieldMap[paymentType]
  return field && field in data ? data[field] : null
}

export const mapGcpPaymentTypeToField = (
  data: ResponseData,
  paymentType: GCPPaymentType,
): number | null => {
  const fieldMap: Record<GCPPaymentType, string> = {
    OnDemand: 'PriceOnDemand',
    Spot: 'PriceSpot',
    SustainedDiscounts50: 'PriceSustainedDiscounts50',
    SustainedDiscounts75: 'PriceSustainedDiscounts75',
    SustainedDiscounts100: 'PriceSustainedDiscounts100',
    Commit1Yr: 'PriceCommit1Yr',
    Commit3Yr: 'PriceCommit3Yr',
  }

  const field = fieldMap[paymentType]
  return field && field in data ? data[field] : null
}

export const mapAwsRdsPaymentTypeToField = (
  data: any,
  paymentType: string,
): number | null => {
  const fieldMap: Record<string, string> = {
    OnDemand: 'OnDemandHour',
    Reserved1yrStandardNoUpfront: 'Reserved1yrStandardNoUpfrontHour',
    Reserved1yrStandardPartialUpfront:
      'Reserved1yrStandardPartialUpfrontEffectiveHour',
    Reserved1yrStandardAllUpfront: 'Reserved1yrStandardAllUpfrontEffectiveHour',
    Reserved3yrStandardNoUpfront: 'Reserved3yrStandardNoUpfrontHour',
    Reserved3yrStandardPartialUpfront:
      'Reserved3yrStandardPartialUpfrontEffectiveHour',
    Reserved3yrStandardAllUpfront: 'Reserved3yrStandardAllUpfrontEffectiveHour',
  }

  const field = fieldMap[paymentType]
  return field && field in data ? data[field] : null
}

export async function generateSkuAwsEc2Query(
  orgId: number,
  filter: SkuExplorerFilter,
): Promise<Prisma.Sql> {
  const { paymentType, timeOption } = filter
  const filterQuery = buildSkuExplorerFilterQuery(CloudProvider.AWS, filter)

  const priceColumn = buildSkuPricingColumnByPaymentType(
    CloudProvider.AWS,
    paymentType,
  )
  const instancePrice = applyTimeOptionMultiplier(priceColumn, timeOption)

  return Prisma.sql`
    WITH aws_ec2_instance_view AS (
      SELECT DISTINCT
        rd.id AS "id",
        i."provider" AS "provider",
        'EC2' AS "serviceType",
        rd."cloudId" AS "cloudId",
        rd."name" AS "resourceName",
        i.id AS "integrationId",
        i."name" AS "integrationName",
        rd.variant ->> 'InstanceType' AS "instanceType",
        rd."regionId" AS "regionId",
        eawst."instanceFamily" AS "instanceFamily",
        eawst."processorVCPUCount" AS "vCPUs",
        CASE WHEN (eawst."memorySizeInMB")::NUMERIC % 1024 = 0 THEN
          ROUND((eawst."memorySizeInMB")::NUMERIC / 1024)
        ELSE
          ROUND((eawst."memorySizeInMB")::NUMERIC / 1024, 2)
        END AS "memory",
        COALESCE(eawst."processorArchitecture"[1], '') AS "cpuArchitecture",
        eawst."hasGPU" AS "hasGPU",
        ${instancePrice} AS "instancePrice",
        eawsp."bestOnDemandHourPrice" AS "bestOnDemandHourPrice",
        eawsp."bestOnDemandHourPriceRegion" AS "bestPriceRegion",
        eawsp."bestOnDemandHourPriceDiff" AS "bestPriceDiff",
        eawsp."createdDateTime" AS "createdDateTime"
      FROM
        cloud_provider_driver.resource_data AS rd
        INNER JOIN cloud_provider_driver.job_info AS ji ON rd."jobInfoId" = ji.id
        INNER JOIN cloud_provider_driver.integration AS i ON ji."integrationId" = i.id
        INNER JOIN cloud_provider_driver.resource_type AS rt ON rt."id" = ji."resourceTypeId"
        LEFT JOIN cloud_provider_driver.export_aws_ec2_prices AS eawsp
          ON rd.variant ->> 'InstanceType' = eawsp."instanceType"
          AND rd."regionId" = eawsp.region
        LEFT JOIN cloud_provider_driver.export_aws_ec2_types AS eawst
          ON rd.variant ->> 'InstanceType' = eawst."instanceType"
      WHERE
        rd."isDeleted" IS FALSE
        AND rd."resourceState" = 'RUNNING'
        AND i."orgId" = ${orgId}
        AND i."provider" = 'AWS'
        AND i."isDeleted" IS FALSE
        AND rd.variant ->> 'InstanceType' IS NOT NULL
        AND rt."label" = 'Instance'
        ${filterQuery}
    )
    SELECT * FROM aws_ec2_instance_view
    `
}

export async function generateSkuAwsRdsQuery(
  orgId: number,
  filter: SkuExplorerFilter,
): Promise<Prisma.Sql> {
  const { paymentType, timeOption } = filter
  const filterQuery = buildSkuAwsRdsFilterQuery(filter)

  const rdsPriceColumn = (() => {
    switch (paymentType) {
      case SkuPaymentType.Reserved1yrStandardNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eardsp."reserved"->'1yr'->'standard'->>'noUpfront', '')::NUMERIC, 0)`
      case SkuPaymentType.Reserved1yrStandardPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eardsp."reserved"->'1yr'->'standard'->'partialUpfront'->>'effectiveHour', '')::NUMERIC, 0)`
      case SkuPaymentType.Reserved1yrStandardAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eardsp."reserved"->'1yr'->'standard'->'allUpfront'->>'effectiveHour', '')::NUMERIC, 0)`
      case SkuPaymentType.Reserved3yrStandardNoUpfront:
        return Prisma.sql`COALESCE(NULLIF(eardsp."reserved"->'3yr'->'standard'->>'noUpfront', '')::NUMERIC, 0)`
      case SkuPaymentType.Reserved3yrStandardPartialUpfront:
        return Prisma.sql`COALESCE(NULLIF(eardsp."reserved"->'3yr'->'standard'->'partialUpfront'->>'effectiveHour', '')::NUMERIC, 0)`
      case SkuPaymentType.Reserved3yrStandardAllUpfront:
        return Prisma.sql`COALESCE(NULLIF(eardsp."reserved"->'3yr'->'standard'->'allUpfront'->>'effectiveHour', '')::NUMERIC, 0)`
      case SkuPaymentType.OnDemand:
      default:
        return Prisma.sql`COALESCE(eardsp."onDemandHour", 0)`
    }
  })()

  const instancePrice = applyTimeOptionMultiplier(rdsPriceColumn, timeOption)

  return Prisma.sql`
    WITH aws_rds_instance_view AS (
      SELECT DISTINCT
        rd.id AS "id",
        i."provider" AS "provider",
        'RDS' AS "serviceType",
        rd."cloudId" AS "cloudId",
        rd."name" AS "resourceName",
        i.id AS "integrationId",
        i."name" AS "integrationName",
        eardst."instanceFamily" AS "instanceFamily",
        rd.variant ->> 'DBInstanceClass' AS "instanceType",
        rd."regionId" AS "regionId",
        eardst."processorVCPUCount" AS "vCPUs",
        COALESCE(eardst."processorArchitecture"[1], '') AS "cpuArchitecture",
        CASE WHEN (eardst."memorySizeInMB")::NUMERIC % 1024 = 0 THEN
          ROUND((eardst."memorySizeInMB")::NUMERIC / 1024)
        ELSE
          ROUND((eardst."memorySizeInMB")::NUMERIC / 1024, 2)
        END AS "memory",
        ${instancePrice} AS "instancePrice",
        eardsp."bestOnDemandHourPrice" AS "bestOnDemandHourPrice",
        eardsp."bestOnDemandHourPriceRegion" AS "bestPriceRegion",
        eardsp."bestOnDemandHourPriceDiff" AS "bestPriceDiff",
        eardsp."databaseEngine" AS "databaseEngine",
        eardsp."licenseModel" AS "licenseModel",
        eardsp."createdDateTime" AS "createdDateTime"
      FROM
        cloud_provider_driver.resource_data AS rd
        INNER JOIN cloud_provider_driver.job_info AS ji ON rd."jobInfoId" = ji.id
        INNER JOIN cloud_provider_driver.integration AS i ON ji."integrationId" = i.id
        INNER JOIN cloud_provider_driver.resource_type AS rt ON rt."id" = ji."resourceTypeId"
        LEFT JOIN cloud_provider_driver.export_aws_rds_prices AS eardsp
          ON rd.variant ->> 'DBInstanceClass' = eardsp."instanceType"
          AND rd."regionId" = eardsp.region
        LEFT JOIN cloud_provider_driver.export_aws_rds_types AS eardst
          ON rd.variant ->> 'DBInstanceClass' = eardst."instanceType"
      WHERE
        rd."isDeleted" IS FALSE
        AND rd."resourceState" = 'RUNNING'
        AND i."orgId" = ${orgId}
        AND i."provider" = 'AWS'
        AND i."isDeleted" IS FALSE
        AND rd.variant ->> 'DBInstanceClass' IS NOT NULL
        AND rt."name" = 'DbRdsInstance'
        ${filterQuery}
    )
    SELECT * FROM aws_rds_instance_view
  `
}

export async function generateSkuAzureVmQuery(
  orgId: number,
  filter: SkuExplorerFilter,
): Promise<Prisma.Sql> {
  const { timeOption } = filter
  const filterQuery = buildSkuExplorerFilterQuery(CloudProvider.AZURE, filter)

  const linuxPriceColumnWithTimeOption = applyTimeOptionMultiplier(
    Prisma.sql`eazp."linuxPrice"`,
    timeOption,
  )
  const windowsPriceColumnWithTimeOption = applyTimeOptionMultiplier(
    Prisma.sql`eazp."windowsPrice"`,
    timeOption,
  )

  return Prisma.sql`
    WITH azure_vm_instance_view AS (
      SELECT DISTINCT
        rd.id AS "id",
        'VM' AS "serviceType",
        rd.variant -> 'vmHardwareInfo' ->> 'name' AS "vmName",
        rd.variant -> 'vmHardwareInfo' ->> 'numberOfCores' AS "vCPUs",
        CASE WHEN (rd.variant -> 'vmHardwareInfo' ->> 'memoryInMB')::NUMERIC % 1024 = 0 THEN
          ROUND((rd.variant -> 'vmHardwareInfo' ->> 'memoryInMB')::NUMERIC / 1024)
        ELSE
          ROUND((rd.variant -> 'vmHardwareInfo' ->> 'memoryInMB')::NUMERIC / 1024, 2)
        END AS "memory",
        i.provider AS "provider",
        rd."cloudId" AS "cloudId",
        rd."name" AS "resourceName",
        i.id AS "integrationId",
        i."name" AS "integrationName",
        rd."regionId" AS "regionId",
        eazp."regionName" AS "regionName",
        ${linuxPriceColumnWithTimeOption} AS "linuxPrice",
        ${windowsPriceColumnWithTimeOption} AS "windowsPrice",
        eazp."bestPriceRegion" AS "bestPriceRegion",
        eazp."createdDateTime" AS "createdDateTime"
      FROM
        cloud_provider_driver.resource_data AS rd
        INNER JOIN cloud_provider_driver.job_info AS ji ON rd."jobInfoId" = ji.id
        INNER JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        INNER JOIN cloud_provider_driver.resource_type AS rt ON rt."id" = ji."resourceTypeId"
        LEFT JOIN cloud_provider_driver.export_azure_vm_prices AS eazp
          ON rd.variant -> 'vmHardwareInfo' ->> 'name' = eazp."vmName"
          AND rd."regionId" = eazp."regionId"
      WHERE
        rd."isDeleted" = FALSE
        AND rd."resourceState" = 'RUNNING'
        AND i."orgId" = ${orgId}
        AND i.provider = 'AZURE'
        AND i."isDeleted" = FALSE
        AND rd.variant -> 'vmHardwareInfo' ->> 'name' IS NOT NULL
        AND rt."label" = 'Instance'
        ${filterQuery}
    )
    SELECT * FROM azure_vm_instance_view
  `
}

export async function generateSkuGcpComputeQuery(
  orgId: number,
  filter: SkuExplorerFilter,
): Promise<Prisma.Sql> {
  const { paymentType, timeOption } = filter
  const filterQuery = buildSkuExplorerFilterQuery(CloudProvider.GCP, filter)

  const priceColumn = buildSkuPricingColumnByPaymentType(
    CloudProvider.GCP,
    paymentType,
  )
  const instancePrice = applyTimeOptionMultiplier(priceColumn, timeOption)

  return Prisma.sql`
    WITH gcp_compute_instance_view AS (
      SELECT DISTINCT
        rd.id AS "id",
        'COMPUTE' AS "serviceType",
        regexp_replace(rd.variant->>'machineType', '^.+\/', '') AS "instanceType",
        egcpt."instanceFamily" AS "instanceFamily",
        egcpt."processorVCPUCount" AS "vCPUs",
        CASE WHEN (egcpt."memorySizeInMB")::NUMERIC % 1024 = 0 THEN
          ROUND((egcpt."memorySizeInMB")::NUMERIC / 1024)
        ELSE
          ROUND((egcpt."memorySizeInMB")::NUMERIC / 1024, 2)
        END AS "memory",
        egcpt."processorArchitecture" AS "cpuArchitecture",
        i.provider AS "provider",
        rd."cloudId" AS "cloudId",
        rd."name" AS "resourceName",
        i.id AS "integrationId",
        i."name" AS "integrationName",
        rd."regionId" AS "regionId",
        ${instancePrice} AS "instancePrice",
        egcpp."bestOnDemandHourPrice" AS "bestOnDemandHourPrice",
        egcpp."bestOnDemandHourPriceRegion" AS "bestPriceRegion",
        egcpp."bestOnDemandHourPriceDiff" AS "bestPriceDiff",
        egcpp."createdDateTime" AS "createdDateTime"
      FROM
        cloud_provider_driver.resource_data AS rd
        INNER JOIN cloud_provider_driver.job_info AS ji ON rd."jobInfoId" = ji.id
        INNER JOIN cloud_provider_driver.integration i ON ji."integrationId" = i.id
        INNER JOIN cloud_provider_driver.resource_type AS rt ON rt."id" = ji."resourceTypeId"
        LEFT JOIN cloud_provider_driver.export_gcp_compute_prices AS egcpp
          ON regexp_replace(rd.variant->>'machineType', '^.+\/', '') = egcpp."instanceType"
          AND rd."regionId" = egcpp."region"
        LEFT JOIN cloud_provider_driver.export_gcp_compute_types AS egcpt
          ON regexp_replace(rd.variant->>'machineType', '^.+\/', '') = egcpt."instanceType"
      WHERE
        rd."isDeleted" = FALSE
        AND rd."resourceState" = 'RUNNING'
        AND i."orgId" = ${orgId}
        AND i.provider = 'GCP'
        AND i."isDeleted" = FALSE
        AND rd.variant->>'machineType' IS NOT NULL
        AND rt."label" = 'Instance'
        ${filterQuery}
    )
    SELECT * FROM gcp_compute_instance_view
    `
}

export function getRegionNameMapping(
  regionId: string,
  provider: CloudProvider,
): string {
  switch (provider) {
    case CloudProvider.AWS:
      return AwsRegionMapping[regionId]
    case CloudProvider.AZURE:
      return AzureRegionMapping[regionId]
    case CloudProvider.GCP:
      return GcpRegionMapping[regionId]
    default:
      return regionId
  }
}

export function getVmTier(vmName: string): VmTierStatus {
  const prefix = Object.keys(VM_TIER_MAP).find((key) => vmName.startsWith(key))
  return prefix ? VM_TIER_MAP[prefix] : VmTierStatus.UNKNOWN
}

export function convertToMiBPerSec(bytesPerSecond: string | number): string {
  return `${(Number(bytesPerSecond) / (1024 * 1024)).toFixed(0)} MiB/sec`
}

export function mapSpecsToArray(
  specs: Record<string, any>,
  labels: Record<string, { key: string; label: string }>,
): InstanceSpec[] {
  return Object.keys(specs).map((key) => ({
    label: labels[key]?.label || key,
    key: labels[key]?.key || key,
    value: specs[key],
  }))
}

export const transformAwsEc2AdjustedPrices = (
  data: any,
  timeOption: SkuTimeOption,
) => {
  // Define the field labels for different types of pricing
  const labels: Record<string, string> = {
    OnDemandHour: 'On Demand',
    Reserved1yrStandardNoUpfrontHour: 'Reserved 1yr Standard',
    Reserved1yrStandardPartialUpfrontEffectiveHour: 'Reserved 1yr Standard',
    Reserved1yrStandardAllUpfrontEffectiveHour: 'Reserved 1yr Standard',
    Reserved1yrConvertibleNoUpfrontHour: 'Reserved 1yr Convertible',
    Reserved1yrConvertiblePartialUpfrontEffectiveHour:
      'Reserved 1yr Convertible',
    Reserved1yrConvertibleAllUpfrontEffectiveHour: 'Reserved 1yr Convertible',
    Reserved3yrStandardNoUpfrontHour: 'Reserved 3yr Standard',
    Reserved3yrStandardPartialUpfrontEffectiveHour: 'Reserved 3yr Standard',
    Reserved3yrStandardAllUpfrontEffectiveHour: 'Reserved 3yr Standard',
    Reserved3yrConvertibleNoUpfrontHour: 'Reserved 3yr Convertible',
    Reserved3yrConvertiblePartialUpfrontEffectiveHour:
      'Reserved 3yr Convertible',
    Reserved3yrConvertibleAllUpfrontEffectiveHour: 'Reserved 3yr Convertible',
    SavingsCompute1yrNoUpfront: 'Savings Compute 1yr',
    SavingsCompute1yrPartialUpfront: 'Savings Compute 1yr',
    SavingsCompute1yrAllUpfront: 'Savings Compute 1yr',
    SavingsCompute3yrNoUpfront: 'Savings Compute 3yr',
    SavingsCompute3yrPartialUpfront: 'Savings Compute 3yr',
    SavingsCompute3yrAllUpfront: 'Savings Compute 3yr',
    SavingsInstance1yrNoUpfront: 'Savings Instance 1yr',
    SavingsInstance1yrPartialUpfront: 'Savings Instance 1yr',
    SavingsInstance1yrAllUpfront: 'Savings Instance 1yr',
    SavingsInstance3yrNoUpfront: 'Savings Instance 3yr',
    SavingsInstance3yrPartialUpfront: 'Savings Instance 3yr',
    SavingsInstance3yrAllUpfront: 'Savings Instance 3yr',
    SpotAvgPrice: 'Spot',
  }

  // Map adjustedPrices with labels and types
  const adjustedPrices = Object.keys(data.Prices[0])
    .map((key) => {
      if (labels[key]) {
        let type = 'All Upfront'
        if (key.includes('NoUpfront')) {
          type = 'No Upfront'
        } else if (key.includes('PartialUpfront')) {
          type = 'Partial Upfront'
        } else if (key.includes('AllUpfront')) {
          type = 'All Upfront'
        }

        return {
          label: labels[key],
          type: type,
          price: calculatePrice(data.Prices[0][key], timeOption),
        }
      }
      return null
    })
    .filter(Boolean)

  return adjustedPrices
}

export const transformAwsRdsAdjustedPrices = (
  data: any,
  timeOption: SkuTimeOption,
) => {
  // Define the field labels for different types of RDS pricing
  const labels: Record<string, string> = {
    OnDemandHour: 'On Demand',
    Reserved1yrStandardNoUpfrontHour: 'Reserved 1yr Standard',
    Reserved1yrStandardPartialUpfrontEffectiveHour: 'Reserved 1yr Standard',
    Reserved1yrStandardAllUpfrontEffectiveHour: 'Reserved 1yr Standard',
    Reserved3yrStandardNoUpfrontHour: 'Reserved 3yr Standard',
    Reserved3yrStandardPartialUpfrontEffectiveHour: 'Reserved 3yr Standard',
    Reserved3yrStandardAllUpfrontEffectiveHour: 'Reserved 3yr Standard',
  }

  // Map adjustedPrices with labels and types for RDS
  const adjustedPrices = Object.keys(data.Prices[0])
    .map((key) => {
      if (labels[key]) {
        let type = 'All Upfront'
        if (key.includes('NoUpfront')) {
          type = 'No Upfront'
        } else if (key.includes('PartialUpfront')) {
          type = 'Partial Upfront'
        } else if (key.includes('AllUpfront')) {
          type = 'All Upfront'
        }

        return {
          label: labels[key],
          type: type,
          price: calculatePrice(data.Prices[0][key], timeOption),
        }
      }
      return null
    })
    .filter(Boolean)

  return adjustedPrices
}

export function getMappedRegions(
  provider: string,
  regionId: string,
): { AWS?: string; GCP?: string; AZURE?: string } | null {
  const providerMap = regionMappingAcrossProvider[provider]
  if (!providerMap) return null

  const mapping = providerMap[regionId]
  if (mapping) return mapping

  // Fallback: find nearest mapped region using continent grouping from findRegionsByContinent
  const continentRegions = findRegionsByContinent(regionId)
  const providerRegions = continentRegions?.[provider] || []
  for (const region of providerRegions) {
    const fallback = providerMap[region.code]
    if (fallback) return fallback
  }

  return null
}


export function findSmallestPrice(prices: any[]): {
  field: string
  value: number
  region: string
  operatingSystem: string
} | null {
  let smallest: {
    field: string
    value: number
    region: string
    operatingSystem: string
  } | null = null

  for (const price of prices) {
    for (const [key, value] of Object.entries(price)) {
      if (
        typeof value === 'number' &&
        value > 0 &&
        (key === 'OnDemandHour' || key === 'PriceOnDemand')
      ) {
        if (!smallest || value < smallest.value) {
          smallest = {
            field: key,
            value,
            region: price.Region,
            operatingSystem: price.OperatingSystem || price.OSandSoftware,
          }
        }
      }
    }
  }

  return smallest
}

export function findRegionsByContinent(regionCode): {
  [provider: string]: { name: string; code: string }[]
} {
  let targetContinent = null

  // Find the continent corresponding to the input regionCode
  for (const provider in regionMapping) {
    for (const continent in regionMapping[provider]) {
      const region = regionMapping[provider][continent].find(
        (r) => r.code === regionCode,
      )
      if (region) {
        targetContinent = continent
        break
      }
    }
    if (targetContinent) break
  }

  if (!targetContinent) {
    throw new Error(`Region ${regionCode} not found across providers.`)
  }

  // Collect all regions from the same continent grouped by provider
  const regionsByProvider = {}
  for (const provider in regionMapping) {
    const continentRegions = regionMapping[provider][targetContinent] || []
    regionsByProvider[provider] = continentRegions.map((r) => ({
      name: r.name,
      code: r.code,
    }))
  }

  return regionsByProvider
}

export function findRegionsByCountry(
  regionCode: string,
  provider?: string,
): {
  [provider: string]: RegionInfo[]
} {
  // Validate provider if specified
  if (provider && !regionMapping[provider]) {
    throw new Error(
      `Invalid provider: ${provider}. Valid providers are: ${Object.keys(
        regionMapping,
      ).join(', ')}`,
    )
  }

  let targetCountry = null
  let targetName = null

  // First find which country the region belongs to
  const providers = provider ? [provider] : Object.keys(regionMapping)

  for (const currentProvider of providers) {
    for (const country in regionMapping[currentProvider]) {
      const region = regionMapping[currentProvider][country].find(
        (r) => r.code === regionCode,
      )
      if (region) {
        targetCountry = country
        targetName = region.name
        break
      }
    }
    if (targetCountry) break
  }

  if (!targetCountry || !targetName) {
    throw new Error(
      `Region ${regionCode} not found${
        provider ? ` for provider ${provider}` : ' across providers'
      }.`,
    )
  }

  // Country-city mapping for special cases
  const countryMapping: { [key: string]: string[] } = {
    Australia: [
      'sydney',
      'melbourne',
      'victoria',
      'new south wales',
      'canberra',
    ],
    'United States': [
      'virginia',
      'ohio',
      'oregon',
      'california',
      'texas',
      'washington',
      'iowa',
      'wyoming',
      'illinois',
      'phoenix',
      'arizona',
      'las vegas',
      'nevada',
      'utah',
      'salt lake city',
      'dallas',
      'los angeles',
    ],
    Japan: ['tokyo', 'osaka', 'saitama'],
    India: ['mumbai', 'hyderabad', 'delhi', 'pune', 'chennai'],
    Korea: ['seoul', 'busan'],
    'United Kingdom': ['london', 'cardiff'],
    Germany: ['frankfurt', 'berlin'],
    France: ['paris', 'marseille'],
    Italy: ['milan', 'turin'],
    Switzerland: ['zurich', 'geneva'],
    Norway: ['norway'],
    Brazil: ['sao paulo', 'rio'],
    Canada: ['toronto', 'quebec', 'montreal', 'calgary'],
    China: ['hong kong'],
    UAE: ['dubai', 'abu dhabi'],
    'South Africa': ['johannesburg', 'cape town'],
    Israel: ['tel aviv', 'modiin'],
    Spain: ['madrid'],
  }

  // Helper function to determine if a region is in the same country
  function isInSameCountry(regionName: string, targetName: string): boolean {
    const lowerRegion = regionName.toLowerCase()
    const lowerTarget = targetName.toLowerCase()

    // Function to extract location information
    const extractLocation = (name: string): string[] => {
      // Remove common prefixes and parentheses
      const cleanName = name
        .replace(
          /^(us|asia pacific|europe|middle east|australia|central|east|west|north|south)\s*/i,
          '',
        )
        .replace(/[()]/g, '')
        .toLowerCase()

      return cleanName.split(',').map((part) => part.trim())
    }

    const regionParts = extractLocation(lowerRegion)
    const targetParts = extractLocation(lowerTarget)

    // Check direct matches first
    const directMatch = regionParts.some((regionPart) =>
      targetParts.some(
        (targetPart) =>
          regionPart.includes(targetPart) || targetPart.includes(regionPart),
      ),
    )

    if (directMatch) return true

    // Check country mappings
    for (const [, cities] of Object.entries(countryMapping)) {
      const hasTargetCity = cities.some((city) =>
        targetParts.some((part) => part.includes(city)),
      )
      const hasRegionCity = cities.some((city) =>
        regionParts.some((part) => part.includes(city)),
      )

      if (hasTargetCity && hasRegionCity) {
        return true
      }
    }

    return false
  }

  // Collect all regions from the same country
  const regionsByProvider: { [key: string]: RegionInfo[] } = {}

  // If provider is specified, only search within that provider
  const providersToSearch = provider ? [provider] : Object.keys(regionMapping)

  for (const currentProvider of providersToSearch) {
    const matchingRegions = []

    for (const continent in regionMapping[currentProvider]) {
      const regions = regionMapping[currentProvider][continent]
      const sameCountryRegions = regions.filter((r) =>
        isInSameCountry(r.name, targetName),
      )
      matchingRegions.push(...sameCountryRegions)
    }

    if (matchingRegions.length > 0) {
      regionsByProvider[currentProvider] = matchingRegions.map((r) => ({
        name: r.name,
        code: r.code,
      }))
    }
  }

  return regionsByProvider
}

const skuDtoFactories: Partial<
  Record<CloudProvider, Record<string, SkuDtoFactory<SkuServiceSpecificDto>>>
> = {
  [CloudProvider.AWS]: {
    RDS: (instanceType, regionId) => ({
      instanceType: instanceType || 'db.t3.micro',
      regionId: regionId || 'us-east-1',
      currency: 'USD',
      databaseEngine: SkuDatabaseEngine.POSTGRESQL,
      deploymentOption: SkuDeploymentOption.SINGLE_AZ,
      paymentType: SkuPaymentType.OnDemand,
      timeOption: SkuTimeOption.MONTH,
    }),
    EC2: (instanceType, regionId) => ({
      instanceType: instanceType || 't2.micro',
      regionId: regionId || 'us-east-1',
      currency: 'USD',
      tenancy: SkuTenancy.Shared,
      operatingSystem: SkuOperatingSystem.LINUX,
      paymentType: SkuPaymentType.OnDemand,
      timeOption: SkuTimeOption.MONTH,
    }),
  },
  [CloudProvider.AZURE]: {
    VM: (instanceType, regionId) => ({
      vmName: instanceType || 'Standard_B1s',
      regionId: regionId || 'eastus',
      tier: SkuTier.Standard,
      timeOption: SkuTimeOption.MONTH,
      operatingSystem: SkuOperatingSystem.LINUX,
      paymentType: SkuPaymentType.Payasyougo,
      currency: 'USD',
    }),
  },
  [CloudProvider.GCP]: {
    COMPUTE: (instanceType, regionId) => ({
      instanceType: instanceType || 'n1-standard-1',
      regionId: regionId || 'us-central1',
      currency: 'USD',
      operatingSystem: SkuOperatingSystem.LINUX,
      paymentType: SkuPaymentType.OnDemand,
      timeOption: SkuTimeOption.MONTH,
    }),
  },
}

export function createServiceSpecificDto(
  provider: CloudProvider,
  serviceType: SkuServiceType,
  instanceType?: string,
  regionId?: string,
): SkuServiceSpecificDto {
  const providerMap = skuDtoFactories[provider]
  if (!providerMap) {
    throw new Error(`Unsupported provider: ${provider}`)
  }

  const factory = providerMap[serviceType] || providerMap['EC2']
  if (!factory) {
    throw new Error(
      `Unsupported serviceType '${serviceType}' for provider '${provider}'`,
    )
  }

  return factory(instanceType, regionId)
}

export function createDefaultDto(
  provider: CloudProvider,
  instanceType?: string,
  regionId?: string,
) {
  switch (provider) {
    case 'AWS':
      return {
        instanceType: instanceType || 't2.micro',
        regionId: regionId || 'us-east-1',
        currency: 'USD',
        tenancy: SkuTenancy.Shared,
        operatingSystem: SkuOperatingSystem.LINUX,
        paymentType: SkuPaymentType.OnDemand,
        timeOption: SkuTimeOption.MONTH,
      } as
        | SkuAwsEc2ProviderChangesDto
        | SkuAwsEc2RegionChangesDto
        | SkuAwsEc2PlatformChangesDto
    case 'GCP':
      return {
        instanceType: instanceType || 'n1-standard-1',
        regionId: regionId || 'us-central1',
        currency: 'USD',
        operatingSystem: SkuOperatingSystem.LINUX,
        paymentType: SkuPaymentType.OnDemand,
        timeOption: SkuTimeOption.MONTH,
      } as
        | SkuGcpComputeRegionChangesDto
        | SkuGcpComputePlatformChangesDto
        | SkuGcpComputeProviderChangesDto
    case CloudProvider.AZURE:
      return {
        vmName: instanceType || 'Standard_B1s',
        regionId: regionId || 'eastus',
        tier: SkuTier.Standard,
        timeOption: SkuTimeOption.MONTH,
        operatingSystem: SkuOperatingSystem.LINUX,
        paymentType: SkuPaymentType.Payasyougo,
        currency: 'USD',
      } as
        | SkuAzureVmRegionChangesDto
        | SkuAzureVmPlatformChangesDto
        | SkuAzureVmProviderChangesDto
    default:
      throw new Error('Invalid provider or type')
  }
}
