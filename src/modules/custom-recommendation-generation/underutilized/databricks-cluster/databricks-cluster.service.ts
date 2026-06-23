import { Injectable, Logger } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { InstanceTypeMappingType } from '@modules/system/instance-type/types/instance-type'
import { AWS_HOURS_IN_MONTH } from '@common/constants/threshold.constant'

@Injectable()
export class UnderutilizedDatabricksClusterService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_DATABRICKS_CLUSTER,
    )
  }

  async generate(orgId: number, jobId: number, resourceData: ResourceData) {
    this.logger.debug(`[DBX:${resourceData.id}] generate called`)
    return super.generate(orgId, jobId, resourceData)
  }

  async getPotentialSaving(orgId: number, resourceData: ResourceData): Promise<number> {
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    this.logger.debug(`[DBX:${resourceData.id}] Current: ${currentFamily?.name} (${currentFamily?.hourlyCost || 'NULL'})`)
    
    if (!currentFamily || !currentFamily.hourlyCost) return 0
  
    const downStepFamily = await this.getDownsizingType(resourceData, currentFamily)
    this.logger.debug(`[DBX:${resourceData.id}] Downsize: ${downStepFamily?.name} (${downStepFamily?.hourlyCost || 'NULL'})`)
    
    if (!downStepFamily || !downStepFamily.hourlyCost) return 0
  
    const saving = (currentFamily.hourlyCost - downStepFamily.hourlyCost) * AWS_HOURS_IN_MONTH
    this.logger.debug(`[DBX:${resourceData.id}] Saving: $${saving.toFixed(2)}`)
    
    return saving > 0 ? Math.round(saving * 100) / 100 : 0
  }  

  private async getCurrentFamilyType(resourceData: ResourceData): Promise<InstanceTypeMappingType | null> {
    const provider = await this.getCloudProvider(resourceData)
    const region = resourceData.regionId
    const variant = resourceData.variant as any
    const skuName = variant?.sku?.name?.toLowerCase()
  
    const skuToInstance: Record<string, string> = {
      'standard': 'Standard_D4s_v3',
      'premium': 'Standard_D8s_v3', 
      'enterprise': 'Standard_D16s_v3',
      'trial': 'Standard_D2s_v3',
    }
    
    const currentInstance = skuToInstance[skuName] || 'Standard_D4s_v3'
    
    const family = await this.prisma.instanceTypeMapping.findFirst({
      where: { provider, name: currentInstance, regionId: region, hourlyCost: { not: null } },
    })
    
    this.logger.debug(`[DBX:${resourceData.id}] SKU:${skuName || 'unknown'} → ${currentInstance}`)
    return family
  }  

  private async getDownsizingType(
    resourceData: ResourceData,
    currentFamily: InstanceTypeMappingType,
  ): Promise<InstanceTypeMappingType | null> {
    const provider = await this.getCloudProvider(resourceData)
    const familyPrefix = currentFamily.name.split('.')[0]

    let downStepQuery = `
      SELECT * FROM "cloud_provider_driver"."instance_type_mapping"
      WHERE "provider" = '${provider}'
        AND "regionId" = '${currentFamily.regionId}'
        AND "name" LIKE '${familyPrefix}.%'
        AND "cpu" < ${currentFamily.cpu}
        AND "hourlyCost" IS NOT NULL
        AND "hourlyCost" < ${currentFamily.hourlyCost}
        AND "name" NOT LIKE '%NC%'    -- Exclude GPU (NC-series)
        AND "name" NOT LIKE '%NV%'    -- Exclude GPU (NV-series)  
        AND "name" NOT LIKE '%ND%'    -- Exclude GPU (ND-series)
        AND "name" NOT LIKE '%A100%'  -- Exclude GPU (A100)
        AND "name" NOT LIKE '%V100%'  -- Exclude GPU (V100)
      ORDER BY "cpu" DESC, "hourlyCost" ASC
      LIMIT 1
    `
    
    let downStepFamily = await this.prisma.connectSlaveDB().$queryRawUnsafe<any>(downStepQuery)
    if (downStepFamily?.length) {
      this.logger.debug(`[DBX:${resourceData.id}] Same-family downsize: ${downStepFamily[0].name}`)
      return downStepFamily[0] as InstanceTypeMappingType
    }

    downStepQuery = `
      SELECT * FROM "cloud_provider_driver"."instance_type_mapping"
      WHERE "provider" = '${provider}'
        AND "regionId" = '${currentFamily.regionId}'
        AND "cpu" < ${currentFamily.cpu}
        AND "hourlyCost" IS NOT NULL
        AND "hourlyCost" < ${currentFamily.hourlyCost}
        AND "name" NOT LIKE '%NC%'
        AND "name" NOT LIKE '%NV%' 
        AND "name" NOT LIKE '%ND%'
        AND "name" NOT LIKE '%A100%'
        AND "name" NOT LIKE '%V100%'
      ORDER BY "cpu" DESC, "hourlyCost" ASC
      LIMIT 1
    `

    downStepFamily = await this.prisma.connectSlaveDB().$queryRawUnsafe<any>(downStepQuery)
    this.logger.debug(`[DBX:${resourceData.id}] Downsize: ${downStepFamily?.[0]?.name ?? 'NONE'} (${downStepFamily?.[0]?.hourlyCost ?? 'NULL'})`)
    return downStepFamily?.length ? downStepFamily[0] as InstanceTypeMappingType : null
  }

  async getCurrentCost(orgId: number, resourceData: ResourceData, currentFamily?: InstanceTypeMappingType | null): Promise<number> {
    const family = currentFamily || await this.getCurrentFamilyType(resourceData)
    return family?.hourlyCost ? family.hourlyCost * AWS_HOURS_IN_MONTH : 0
  }

  async getTitle(resourceData: ResourceData, potentialSaving = 0): Promise<string> {
    if (potentialSaving < 1) return ''
    
    const currentFamily = await this.getCurrentFamilyType(resourceData)
    if (!currentFamily) return ''
    
    const downStepFamily = await this.getDownsizingType(resourceData, currentFamily)
    if (!downStepFamily) return ''
    
    const titleTemplate = BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_DATABRICKS_CLUSTER].RUNNING
    const title = StringUtils.replaceString(titleTemplate, {
      '{{cost}}': `$${potentialSaving.toFixed(2)} / Month`,
      '{{cloudId}}': resourceData.cloudId,
      '{{familyType}}': `${currentFamily.name} → ${downStepFamily.name}`,
    })
    
    this.logger.debug(`[DBX:${resourceData.id}] Title: ${title}`)
    return title
  }  

  async getAction(): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_DATABRICKS_CLUSTER
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_DATABRICKS_CLUSTER
  }
}