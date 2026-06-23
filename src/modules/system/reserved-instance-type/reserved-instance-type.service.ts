import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaService } from '../../prisma/prisma.service'
import { ReservedInstanceTypeMappingType } from './types/reserved-instance-type'
import { Prisma } from '@prisma/client'
import axios from 'axios'

@Injectable()
export class ReservedInstanceTypeService {
  constructor(private readonly prisma: PrismaService) {}

  private logger = new Logger(ReservedInstanceTypeService.name)

  async syncReservedInstanceType() {
    this.logger.log('Start sync instance type')
    const aws = await this.getAWS()
    const instanceTypes: Prisma.ReservedInstanceTypeMappingCreateInput[] = [
      ...aws,
    ]
    if (instanceTypes.length) {
      const deletedReservedInstance =
        this.prisma.reservedInstanceTypeMapping.deleteMany()
      const reservedInstance =
        this.prisma.reservedInstanceTypeMapping.createMany({
          data: instanceTypes,
          skipDuplicates: true,
        })
      try {
        await this.prisma
          .connectMasterDB()
          .$transaction([deletedReservedInstance, reservedInstance])
      } catch (error) {
        this.logger.warn(
          `Error reserved instance types: ${error.message}, stack: ${error.stack}`,
        )
      }
    }

    this.logger.log(
      `✅ Sync reserved instance type completed: ${instanceTypes.length}`,
    )
  }

  private async getAWS(): Promise<ReservedInstanceTypeMappingType[]> {
    const apiEndpoint =
      'https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/index.json'

    try {
      const response = await axios.get(apiEndpoint)
      const data = response.data
      const currentRegionIndexUrl =
        data.offers.AmazonEC2.currentSavingsPlanIndexUrl
      const reservedInstanceResponse = await axios.get(
        `https://pricing.us-east-1.amazonaws.com${currentRegionIndexUrl}`,
      )
      const reservedInstanceData = reservedInstanceResponse.data
      const dataSavingPlans = []
      // Extract reserved instance types and prices for all regions
      for (const region of reservedInstanceData.regions) {
        this.logger.log({ region })
        const regionData = region
        const regionName = regionData.regionCode
        const regionPricingUrl = regionData.versionUrl

        // Send HTTP GET request to the region's pricing URL
        const regionPricingResponse = await axios.get(
          `https://pricing.us-east-1.amazonaws.com${regionPricingUrl}`,
        )
        const regionPricingData = regionPricingResponse.data
        const products = regionPricingData.products
        const productMapping = {}
        // Extract reserved instance pricing for the region
        if (products) {
          for (let i = 0; products.length > i; i++) {
            const product = products[i]
            const attributes = product?.attributes
            if (
              attributes?.purchaseOption == 'All Upfront' &&
              attributes?.purchaseTerm == '3yr'
            ) {
              productMapping[product.sku] = product
              productMapping[product.sku].regionName = regionName
            }
          }
        }
        const savingPlans = regionPricingData.terms.savingsPlan
        if (savingPlans) {
          for (let i = 0; savingPlans.length > i; i++) {
            const savingPlan = savingPlans[i]
            if (productMapping[savingPlan.sku]) {
              const product = productMapping[savingPlan.sku]
              const rates = savingPlan.rates
              const unusedBox = rates.find(
                (rate) => rate.discountedUsageType.indexOf('UnusedBox') >= 0,
              )
              if (unusedBox) {
                const instanceType = unusedBox.discountedUsageType.split(':')[1]
                if (instanceType) {
                  let region
                  const regionName = product.regionName
                  if (
                    regionName == 'us-gov-east-1' ||
                    regionName == 'us-gov-west-1'
                  ) {
                    region = regionName
                  } else {
                    const arr = regionName.split('-')
                    region = `${arr[0]}-${arr[1]}-${arr[2]}`
                  }

                  const content: ReservedInstanceTypeMappingType = {
                    regionId: region,
                    name: instanceType || 'unknown',
                    provider: CloudProvider.AWS,
                    type: product?.attributes?.purchaseOption,
                    year: +savingPlan.leaseContractLength.duration,
                    hourlyCost: +unusedBox.discountedRate.price,
                    variant: {
                      info: productMapping[savingPlan.sku],
                      plan: { ...savingPlan, rates: [unusedBox] },
                    },
                  }
                  dataSavingPlans.push(content)
                }
              }
            }
          }
        }
      }
      return dataSavingPlans
    } catch (error) {
      this.logger.warn(
        `Error retrieving reserved instance prices: ${error.message}, stack: ${error.stack}`,
      )
    }
  }
}
