import _ from 'lodash'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import { StringUtils } from '@utils'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { InstanceTypeMappingType } from '@modules/system/instance-type/types/instance-type'

const HOUR_IN_1MONTH = 24 * 30

const ENGINE_MAP = {
  aurora: 'Aurora',
  'aurora-mysql': 'Aurora MySQL',
  'aurora-postgresql': 'Aurora PostgreSQL',
  mariadb: 'MariaDB',
  'sqlserver-ex': 'SQL Server',
  'sqlserver-se': 'SQL Server',
  'sqlserver-web': 'SQL Server',
  'oracle-se1': 'Oracle',
  'oracle-se2': 'Oracle',
  'oracle-se2-cdb': 'Oracle',
  'oracle-ee-cdb': 'Oracle',
  postgres: 'PostgreSQL',
  mysql: 'MySQL',
}

const LICENSE_MAP = {
  'license-included': 'License included',
}

const DATABASE_EDITION_MAP = {
  'sqlserver-ex': 'Express',
  'sqlserver-se': 'Standard',
  'sqlserver-web': 'Web',
  'sqlserver-ee': 'Enterprise',
  'sqlserver-de': 'Developer',
  'oracle-se1': 'Standard',
  'oracle-se2': 'Standard Two',
  'oracle-ee': 'Enterprise',
}

@Injectable()
export class PurchasePlanningRDS extends GenerationBase {
  constructor() {
    super(
      ThresholdType.PurchasePlanning,
      ThresholdCategoryEnum.PURCHASE_PLANNING_RDS,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      
      const currentCost = await this.getCurrentCost(orgId, resourceData)
      if (provider === CloudProvider.AZURE) {
        // For Azure SQL, use export_azure_sql_prices table for pricing comparison
        return await this.getAzureSqlPotentialSaving(resourceData, currentCost)
      } else if (provider === CloudProvider.AWS) {
        // Use existing logic for AWS RDS
        return await this.getAwsRdsPotentialSaving(resourceData, currentCost)
      }
      

      return 0
    } catch (error) {
      this.logger.error(
        `Error calculating potential saving for ${resourceData.cloudId}: ${error.message}`,
      )
      return 0
    }
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      const { variant, regionId }: { variant: any; regionId: string } =
        resourceData

      if (provider === CloudProvider.AWS) {
        const instanceType = variant?.DBInstanceClass
        const databaseEngine = ENGINE_MAP[variant?.Engine]
        const licenseModel = LICENSE_MAP[variant?.LicenseModel]
        const deploymentOption = variant?.MultiAZ ? 'Multi-AZ' : 'Single-AZ'
        const databaseEdition = DATABASE_EDITION_MAP[variant?.Engine]

        if (!instanceType) {
          return 0
        }

        const conditions = []
        if (databaseEngine) {
          conditions.push({
            variant: {
              path: ['DatabaseEngine'],
              equals: databaseEngine,
            },
          })
        }
        if (deploymentOption) {
          conditions.push({
            variant: {
              path: ['DeploymentOption'],
              equals: deploymentOption,
            },
          })
        }
        if (licenseModel) {
          conditions.push({
            variant: {
              path: ['LicenseModel'],
              equals: licenseModel,
            },
          })
        }
        if (databaseEdition) {
          conditions.push({
            variant: {
              path: ['DatabaseEdition'],
              equals: databaseEdition,
            },
          })
        }

        let instance = await this.prisma.instanceTypeMapping.findFirst({
          where: {
            provider: CloudProvider.AWS,
            name: instanceType,
            regionId: regionId,
            AND: conditions,
          },
        })

        if (!instance) {
          instance = await this.prisma.instanceTypeMapping.findFirst({
            where: {
              provider: CloudProvider.AWS,
              name: instanceType,
              AND: conditions,
            },
          })
        }

        if (instance) {
          const instanceVariant = instance.variant as any
          const onDemandHourly = parseFloat(instanceVariant.OnDemandHour || '0')
          return onDemandHourly * HOUR_IN_1MONTH
        }
      } else if (provider === CloudProvider.AZURE) {
        const resourceType = variant?.type
        const sku = variant?.sku

        if (resourceType === 'Microsoft.Sql/servers') {
          return 0
        }

        if (!resourceType || !sku || !regionId) {
          return 0
        }

        const { databaseEngine, databaseEdition, vCoreCount } =
          this.extractAzureSqlInfo(resourceType, sku)

        if (!databaseEngine || !databaseEdition || !vCoreCount) {
          return 0
        }

        const onDemandPricing =
          await this.prisma.exportAzureSqlPrices.findFirst({
            where: {
              regionId: regionId,
              databaseEngine: databaseEngine,
              databaseEdition: databaseEdition,
              vCoreCount: vCoreCount,
              pricingType: 'Consumption',
              hourlyCost: { gt: 0 },
            },
          })

        if (onDemandPricing) {
          return onDemandPricing.hourlyCost * HOUR_IN_1MONTH
        }
      }

      return 0
    } catch (error) {
      this.logger.error(
        `Error calculating current cost for ${resourceData.cloudId}: ${error.message}`,
      )
      return 0
    }
  }

  private async getAwsRdsPotentialSaving(
    resourceData: ResourceData,
    currentCost: number,
  ): Promise<number> {
    const { variant, regionId }: { variant: any; regionId: string } =
      resourceData

    const instanceType = variant?.DBInstanceClass
    const databaseEngine = ENGINE_MAP[variant?.Engine]
    const licenseModel = LICENSE_MAP[variant?.LicenseModel]
    const deploymentOption = variant?.MultiAZ ? 'Multi-AZ' : 'Single-AZ'
    const databaseEdition = DATABASE_EDITION_MAP[variant?.Engine]

    if (!instanceType) {
      return 0
    }

    const conditions = []
    if (databaseEngine) {
      conditions.push({
        variant: {
          path: ['DatabaseEngine'],
          equals: databaseEngine,
        },
      })
    }
    if (deploymentOption) {
      conditions.push({
        variant: {
          path: ['DeploymentOption'],
          equals: deploymentOption,
        },
      })
    }
    if (licenseModel) {
      conditions.push({
        variant: {
          path: ['LicenseModel'],
          equals: licenseModel,
        },
      })
    }
    if (databaseEdition) {
      conditions.push({
        variant: {
          path: ['DatabaseEdition'],
          equals: databaseEdition,
        },
      })
    }

    let instance = await this.prisma.instanceTypeMapping.findFirst({
      where: {
        provider: CloudProvider.AWS,
        name: instanceType,
        regionId: regionId,
        AND: conditions,
      },
    })

    if (!instance) {
      instance = await this.prisma.instanceTypeMapping.findFirst({
        where: {
          provider: CloudProvider.AWS,
          name: instanceType,
          AND: conditions,
        },
      })
    }

  if (!instance) {
    return 0
  }

    const instanceVariant = instance.variant as any
    let reservedHourlyPrice = 0

    if (
      instanceVariant.Reserved3yrStandardPartialUpfrontEffectiveHour &&
      instanceVariant.Reserved3yrStandardPartialUpfrontEffectiveHour !== '\\N'
    ) {
      reservedHourlyPrice = parseFloat(
        instanceVariant.Reserved3yrStandardPartialUpfrontEffectiveHour,
      )
    } else if (
      instanceVariant.Reserved1yrStandardPartialUpfrontEffectiveHour &&
      instanceVariant.Reserved1yrStandardPartialUpfrontEffectiveHour !== '\\N'
    ) {
      reservedHourlyPrice = parseFloat(
        instanceVariant.Reserved1yrStandardPartialUpfrontEffectiveHour,
      )
    }

    if (reservedHourlyPrice > 0) {
      const onDemandMonthly = currentCost
      const reservedMonthly = reservedHourlyPrice * HOUR_IN_1MONTH
      const saving = onDemandMonthly - reservedMonthly

      this.logger.log({
        describe: '_getPotentialSaving_RDS_RI',
        cloudId: resourceData.cloudId,
        regionId,
        instanceType,
        onDemandMonthly,
        reservedMonthly,
        saving,
      })

      return saving > 0 ? saving : 0
    }

    return 0
  }

  private async getAzureSqlPotentialSaving(
    resourceData: ResourceData,
    currentCost: number,
  ): Promise<number> {
    try {
      const variant = resourceData.variant as any
      const resourceType = variant?.type
      const sku = variant?.sku
      const regionId = resourceData.regionId

      if (resourceType === 'Microsoft.Sql/servers') {
        return 0
      }

      if (!resourceType || !sku || !regionId) {
        return 0
      }

      const { databaseEngine, databaseEdition, vCoreCount } =
        this.extractAzureSqlInfo(resourceType, sku)

      if (!databaseEngine || !databaseEdition || !vCoreCount) {
        return 0
      }

      const reservedPricing = await this.prisma.exportAzureSqlPrices.findFirst({
        where: {
          regionId: regionId,
          databaseEngine: databaseEngine,
          databaseEdition: databaseEdition,
          vCoreCount: vCoreCount,
          pricingType: 'Reservation',
          reservationTerm: {
            in: ['3', '1'],
          },
          hourlyCost: { gt: 0 },
        },
        orderBy: [
          {
            reservationTerm: 'desc',
          },
          {
            hourlyCost: 'asc',
          },
        ],
      })

      if (reservedPricing) {
        const onDemandMonthly = currentCost
        const reservedMonthly = reservedPricing.hourlyCost * HOUR_IN_1MONTH
        const saving = onDemandMonthly - reservedMonthly

        this.logger.log({
          describe: '_getPotentialSaving_Azure_SQL_RI',
          cloudId: resourceData.cloudId,
          regionId,
          databaseEngine,
          databaseEdition,
          vCoreCount,
          onDemandMonthly,
          reservedMonthly,
          saving,
        })

        return saving > 0 ? saving : 0
      }

      return 0
    } catch (error) {
      this.logger.error(
        `Error calculating Azure SQL potential saving for ${resourceData.cloudId}: ${error.message}`,
      )
      return 0
    }
  }

  private extractAzureSqlInfo(resourceType: string, sku: any): { databaseEngine: string; databaseEdition: string; vCoreCount: number } {
    let databaseEngine = 'SQL Server'
    let databaseEdition = 'GeneralPurpose'
    let vCoreCount = 1

    if (resourceType.includes('Microsoft.Sql/servers/databases')) {
      databaseEngine = 'SQL Server'
      const originalEdition = sku?.tier || 'Standard'
      
      // Map Azure SQL editions to our pricing table editions
      databaseEdition = originalEdition
      if (originalEdition === 'DataWarehouse' || originalEdition === 'System') {
        // Skip DataWarehouse and System databases as they don't have standard pricing
        return { databaseEngine: null, databaseEdition: null, vCoreCount: null }
      } else if (originalEdition === 'Hyperscale') {
        databaseEdition = 'Premium' // Map Hyperscale to Premium pricing
      } else if (originalEdition === 'Basic') {
        databaseEdition = 'Standard' // Map Basic to Standard pricing
      }

      // Extract vCore count from different SKU patterns
      const skuName = sku?.name || ''

      // Pattern 1: GP_S_Gen5_X (General Purpose)
      let vCoreMatch = skuName.match(/GP_S_Gen5_(\d+)/)
      if (vCoreMatch) {
        vCoreCount = parseInt(vCoreMatch[1])
      } else {
        // Pattern 2: Basic, Standard, Premium with capacity
        if (sku?.capacity) {
          vCoreCount = sku.capacity
        } else {
          // Pattern 3: Try to extract from SKU name
          vCoreMatch = skuName.match(/(\d+)/)
          if (vCoreMatch) {
            vCoreCount = parseInt(vCoreMatch[1])
          }
        }
      }
    } else if (resourceType.includes('Microsoft.DBforPostgreSQL')) {
      databaseEngine = 'PostgreSQL'
      databaseEdition = sku?.tier || 'GeneralPurpose'
      // Extract vCore count from SKU name (e.g., "Standard_D2ds_v5" -> 2 vCores)
      const vCoreMatch = sku?.name?.match(/D(\d+)ds_v\d+/)
      vCoreCount = vCoreMatch ? parseInt(vCoreMatch[1]) : 1
    } else {
      return { databaseEngine: null, databaseEdition: null, vCoreCount: null }
    }

    return { databaseEngine, databaseEdition, vCoreCount }
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      
      if (provider === CloudProvider.AZURE) {
        return 'Purchase Azure SQL Database reserved capacity to save on cost'
      } else {
        return RECOMMENDATION_ACTION_ENUM.PURCHASE_PLANNING_RI
      }
    } catch (error) {
      this.logger.error(`Error getting action for ${resourceData.cloudId}: ${error.message}`)
      return RECOMMENDATION_ACTION_ENUM.PURCHASE_PLANNING_RI
    }
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.PURCHASE_PLANNING_RDS) {
      const setting = await this.getSetting()
      const RISetting = setting[ThresholdCategoryEnum.PURCHASE_PLANNING_RDS]
      if (RISetting?.length) {
        const age = RISetting.find(
          (item) => item.thresholdResource.type == ThresholdResourceEnum.RI_AGE,
        )
        if (age) {
          return age.value
        }
      }
    }
    return category.period
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    try {
      // Only include CPU utilization rules for RDS RI recommendations
      const rules = setting.filter(
        (item) =>
          item.thresholdResource.status &&
          item.thresholdResource.type !== ThresholdResourceEnum.RI_AGE &&
          item.thresholdResource.type === ThresholdResourceEnum.PURCHASE_PLANNING_RDS_CPU_UTILIZATION
      )
      return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
    } catch (error) {
      this.logger.error('Error filtering RDS RI rules:', error)
      return []
    }
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    try {
      const provider = await this.getCloudProvider(resourceData)
      
      if (provider === CloudProvider.AZURE) {
        const title = `Save {{cost}} by purchasing Azure SQL Database reserved capacity for '{{cloudId}}'`
        const txt = StringUtils.replaceString(title, {
          '{{cost}}': potentialSaving === 0 ? 'cost' : `$${potentialSaving} / Month`,
          '{{cloudId}}': resourceData.cloudId,
        })
        return txt
      } else {
        const title = BASED_RULE_TITLE[this.category].RUNNING
        const txt = StringUtils.replaceString(title, {
          '{{cost}}': potentialSaving === 0 ? 'cost' : `$${potentialSaving} / Month`,
          '{{cloudId}}': resourceData.cloudId,
        })
        return txt
      }
    } catch (error) {
      this.logger.error(`Error generating title for ${resourceData.cloudId}: ${error.message}`)
      return ''
    }
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.PURCHASE_PLANNING_RDS
  }
}