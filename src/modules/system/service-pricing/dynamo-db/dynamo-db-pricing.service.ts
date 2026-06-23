import { Injectable } from '@nestjs/common'
import { ServicePricingBase } from '../base/service-pricing.base'
import { ServicePricingType } from '../types/service-pricing-type'
import axios from 'axios'
import {
  DynamoDBPricingType,
  DynamoDBType,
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
export class DynamoDBPricingService extends ServicePricingBase {
  protected async fetchAll(): Promise<ServicePricingType[]> {
    const apiEndpoint =
      'https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/dynamodb/USD/current/dynamodb.json'
    try {
      const response = await axios.get(apiEndpoint)
      const data = response.data
      if (data?.regions) {
        const regions = data.regions
        const listRegions = Object.keys(regions)
        const dataToDB = []
        const templatePricing: ServicePricingType = {
          service: ServicePricingServiceType.DYNAMO_DB,
          provider: CloudProvider.AWS,
          pricingMode: PricingMode.ON_DEMAND,
        }
        for (const region of listRegions) {
          const regionId = REGION_MAPPING[region]
          if (!regionId) {
            continue
          }

          const item = regions[region]
          const pricingReadUnit = Object.assign(
            {
              type: DynamoDBType.STANDARD,
              name: DynamoDBPricingType.PROVISIONED_READ_UNIT,
              hourlyCost: parseFloat(
                item[DynamoDBPricingType.PROVISIONED_READ_UNIT].price,
              ),
              regionId,
            },
            templatePricing,
          )
          dataToDB.push(pricingReadUnit)

          const pricingWriteUnit = Object.assign(
            {
              type: DynamoDBType.STANDARD,
              name: DynamoDBPricingType.PROVISIONED_WRITE_UNIT,
              hourlyCost: parseFloat(
                item[DynamoDBPricingType.PROVISIONED_WRITE_UNIT].price,
              ),
              regionId,
            },
            templatePricing,
          )
          dataToDB.push(pricingWriteUnit)

          const pricingReadUnitIA = Object.assign(
            {
              type: DynamoDBType.STANDARD_INFREQUENT_ACCESS,
              name: DynamoDBPricingType.PROVISIONED_READ_UNIT_IA,
              hourlyCost: parseFloat(
                item[DynamoDBPricingType.PROVISIONED_READ_UNIT_IA].price,
              ),
              regionId,
            },
            templatePricing,
          )
          dataToDB.push(pricingReadUnitIA)

          const pricingWriteUnitIA = Object.assign(
            {
              type: DynamoDBType.STANDARD_INFREQUENT_ACCESS,
              name: DynamoDBPricingType.PROVISIONED_WRITE_UNIT_IA,
              hourlyCost: parseFloat(
                item[DynamoDBPricingType.PROVISIONED_WRITE_UNIT_IA].price,
              ),
              regionId,
            },
            templatePricing,
          )
          dataToDB.push(pricingWriteUnitIA)
        }

        return dataToDB
      }

      return []
    } catch (error) {
      this.logger.warn(
        `Error retrieving DynamoDB prices: ${error.message}, stack: ${error.stack}`,
      )
    }
  }
}
