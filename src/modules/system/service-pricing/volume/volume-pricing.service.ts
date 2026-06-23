import { Injectable } from '@nestjs/common'
import { ServicePricingBase } from '../base/service-pricing.base'
import { ServicePricingType } from '../types/service-pricing-type'
import axios from 'axios'
import {
  ESBPricingType,
  ServicePricingServiceType,
} from '@common/types/service-pricing'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PricingMode } from '@prisma/client'

const REGION_MAPPING = {
  'Africa (Cape Town)': 'af-south-1',
  'Asia Pacific (Hong Kong)': 'ap-east-1',
  'Asia Pacific (Hyderabad)': 'ap-south-2',
  'Asia Pacific (Jakarta)': 'ap-southeast-3',
  'Asia Pacific (Melbourne)': 'ap-southeast-4',
  'Asia Pacific (Mumbai)': 'ap-south-1',
  'Asia Pacific (Osaka)': 'ap-northeast-3',
  'Asia Pacific (Seoul)': 'ap-northeast-2',
  'Asia Pacific (Singapore)': 'ap-southeast-1',
  'Asia Pacific (Sydney)': 'ap-southeast-2',
  'Asia Pacific (Tokyo)': 'ap-northeast-1',
  'Canada (Central)': 'ca-central-1',
  'EU (Frankfurt)': 'eu-central-1',
  'EU (Ireland)': 'eu-west-1',
  'EU (London)': 'eu-west-2',
  'EU (Milan)': 'eu-south-1',
  'EU (Paris)': 'eu-west-3',
  'EU (Spain)': 'eu-south-2',
  'EU (Stockholm)': 'eu-north-1',
  'EU (Zurich)': 'eu-central-2',
  'Middle East (Bahrain)': 'me-south-1',
  'Middle East (UAE)': 'me-central-1',
  'South America (Sao Paulo)': 'sa-east-1',
  'US East (N. Virginia)': 'us-east-1',
  'US East (Ohio)': 'us-east-2',
  'US West (N. California)': 'us-west-1',
  'US West (Oregon)': 'us-west-2',
}
@Injectable()
export class VolumePricingService extends ServicePricingBase {
  protected async fetchAll(): Promise<ServicePricingType[]> {
    const apiEndpoint =
      'https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/ec2/USD/current/ebs.json'
    try {
      const response = await axios.get(apiEndpoint)
      const data = response.data
      if (data?.regions) {
        const regions = data.regions
        const listRegions = Object.keys(regions)
        const dataToDB = []
        const templatePricing: ServicePricingType = {
          service: ServicePricingServiceType.ESB,
          provider: CloudProvider.AWS,
          pricingMode: PricingMode.ON_DEMAND,
        }

        const esbPricingType = Object.values(ESBPricingType)
        for (const region of listRegions) {
          const regionId = REGION_MAPPING[region]
          if (!regionId) {
            continue
          }

          const item = regions[region]

          esbPricingType.forEach((type) => {
            if (item[type]) {
              const option = Object.assign(
                {
                  type: this.getType(type),
                  name: type,
                  hourlyCost: parseFloat(item[type].price) / 24 / 30, // per Month
                  regionId,
                },
                templatePricing,
              )
              dataToDB.push(option)
            }
          })
        }

        return dataToDB
      }

      return []
    } catch (error) {
      this.logger.warn(
        `Error retrieving volume esb prices: ${error.message}, stack: ${error.stack}`,
      )
    }
  }

  getType(type: string) {
    const keys = Object.keys(ESBPricingType)
    const values = Object.values(ESBPricingType)
    const index = values.indexOf(type)
    if (index > -1) {
      return keys[index]
    }
    return ''
  }
}
