import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'

const AWS_HOURS_IN_MONTH = 730
export const NAT_GATEWAY_COST_PER_HOUR_FOR_REGION = {
  'us-east-1': 0.045,
  'us-east-2': 0.045,
  'us-west-1': 0.048,
  'us-west-2': 0.045,
  'us-west-2-lax-1': 0.054,
  'us-west-2-phx-1': 0.054,
  'ca-central-1': 0.05,
  'ca-west-1': 0.05,
  'us-gov-east-1': 0.054,
  'us-gov-west-1': 0.054,
  'af-south-1': 0.057,
  'ap-east-1': 0.065,
  'ap-south-1': 0.056,
  'ap-south-2': 0.056,
  'ap-northeast-1': 0.062,
  'ap-southeast-1': 0.059,
  'ap-southeast-2': 0.059,
  'ap-southeast-3': 0.059,
  'ap-southeast-4': 0.059,
  'ap-southeast-5': 0.05015,
  'ap-northeast-3': 0.062,
  'ap-northeast-2': 0.059,
  'eu-central-1': 0.052,
  'eu-west-1': 0.048,
  'eu-west-2': 0.05,
  'eu-south-1': 0.05,
  'eu-south-2': 0.05,
  'eu-west-3': 0.05,
  'eu-north-1': 0.046,
  'eu-central-2': 0.0572,
  'il-central-1': 0.0504,
  'me-south-1': 0.0528,
  'me-central-1': 0.0528,
  'sa-east-1': 0.093,
  
   // Azure Regions (using same pricing model)
   'eastus': 0.045,          
   'eastus2': 0.045,         
   'westus': 0.048,           
   'westus2': 0.045,          
   'westus3': 0.045,
   'centralus': 0.045,
   'northcentralus': 0.045,
   'southcentralus': 0.045,
   'westcentralus': 0.045,
   'canadacentral': 0.05,     
   'canadaeast': 0.05,
   'brazilsouth': 0.093,      
   'northeurope': 0.048,      
   'westeurope': 0.05,       
   'uksouth': 0.05,
   'ukwest': 0.05,
   'francecentral': 0.05,   
   'francesouth': 0.05,
   'germanywestcentral': 0.052, 
   'norwayeast': 0.046,      
   'switzerlandnorth': 0.0572,
   'switzerlandwest': 0.0572,
   'swedencentral': 0.046,
   'eastasia': 0.059,        
   'southeastasia': 0.059,    
   'japaneast': 0.062,       
   'japanwest': 0.062,
   'koreacentral': 0.059,     
   'koreasouth': 0.059,
   'southindia': 0.056,       
   'centralindia': 0.056,
   'westindia': 0.056,
   'australiaeast': 0.059,   
   'australiasoutheast': 0.059,
   'australiacentral': 0.059,
 
   // GCP Regions (using same pricing model)
   'us-central1': 0.045,     
   'us-east1': 0.045,       
   'us-east4': 0.045,
   'us-west1': 0.048,         
   'us-west2': 0.045,       
   'us-west3': 0.045,
   'us-west4': 0.045,
   'northamerica-northeast1': 0.05, 
   'northamerica-northeast2': 0.05,
   'southamerica-east1': 0.093,      
   'europe-west1': 0.048,           
   'europe-west2': 0.05,           
   'europe-west3': 0.05,             
   'europe-west4': 0.048,
   'europe-west6': 0.0572,          
   'europe-north1': 0.046,           
   'europe-central2': 0.052,       
   'asia-east1': 0.059,              
   'asia-east2': 0.065,             
   'asia-northeast1': 0.062,        
   'asia-northeast2': 0.062,
   'asia-northeast3': 0.062,        
   'asia-south1': 0.056,            
   'asia-south2': 0.056,
   'asia-southeast1': 0.059,         
   'asia-southeast2': 0.059,         
   'australia-southeast1': 0.059,    
   'australia-southeast2': 0.059,
}

@Injectable()
export class IdleNatGateway extends GenerationBase {
  constructor() {
    super(ThresholdType.Idle, ThresholdCategoryEnum.NAT_GATEWAY)
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const natRunningCost =
      (NAT_GATEWAY_COST_PER_HOUR_FOR_REGION[resourceData.regionId] || 0.045) *
      AWS_HOURS_IN_MONTH

    return natRunningCost
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.NAT_GATEWAY
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.IDLE_NAT_GATEWAY
  }
}
