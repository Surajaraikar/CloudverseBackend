import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData, ThresholdCategory } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import _ from 'lodash'
import { ThresholdSettingTenantEntity } from '@modules/threshold-setting-tenant/entities/threshold-setting-tenant.entity'
import {
  DynamoDBPricingType,
  DynamoDBType,
  ServicePricingServiceType,
} from '@common/types/service-pricing'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@Injectable()
export class UnderutilizedDynamoDbService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedPaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_DYNAMO_DB,
    )
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { variant }: { variant: any } = resourceData
    const readUnitCapacity =
      variant?.ProvisionedThroughput?.ReadCapacityUnits || 0
    const writeUnitCapacity =
      variant?.ProvisionedThroughput?.WriteCapacityUnits || 0
    if (readUnitCapacity && writeUnitCapacity) {
      const currentPricing = await this.getCurrentCost(orgId, resourceData)
      if (currentPricing > 0) {
        const type = variant?.TableClassSummary?.TableClass
        let readUnitType
        let writeUnitType
        switch (type) {
          case DynamoDBType.STANDARD:
            readUnitType = DynamoDBPricingType.PROVISIONED_READ_UNIT
            writeUnitType = DynamoDBPricingType.PROVISIONED_WRITE_UNIT
            break
          case DynamoDBType.STANDARD_INFREQUENT_ACCESS:
            readUnitType = DynamoDBPricingType.PROVISIONED_READ_UNIT_IA
            writeUnitType = DynamoDBPricingType.PROVISIONED_WRITE_UNIT_IA
            break
          default:
            return 0
        }

        const readPricing = await this.getPricing(
          resourceData,
          type,
          readUnitType,
        )
        const writePricing = await this.getPricing(
          resourceData,
          type,
          writeUnitType,
        )

        if (readPricing && writePricing) {
          const readUnitMonthly = readPricing.hourlyCost * 24 * 30
          const writeUnitMonthly = writePricing.hourlyCost * 24 * 30
          const recommendReadCapacity = Math.ceil(readUnitCapacity / 2)
          const recommendWriteCapacity = Math.ceil(writeUnitCapacity / 2)
          const potentialSaving =
            currentPricing -
            (recommendReadCapacity * readUnitMonthly +
              recommendWriteCapacity * writeUnitMonthly)

          return potentialSaving
        }
      }
    }

    return 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { variant }: { variant: any } = resourceData
    const readUnitCapacity =
      variant?.ProvisionedThroughput?.ReadCapacityUnits || 0
    const writeUnitCapacity =
      variant?.ProvisionedThroughput?.WriteCapacityUnits || 0

    if (readUnitCapacity && writeUnitCapacity) {
      const type = variant?.TableClassSummary?.TableClass
      let readUnitType
      let writeUnitType
      switch (type) {
        case DynamoDBType.STANDARD:
          readUnitType = DynamoDBPricingType.PROVISIONED_READ_UNIT
          writeUnitType = DynamoDBPricingType.PROVISIONED_WRITE_UNIT
          break
        case DynamoDBType.STANDARD_INFREQUENT_ACCESS:
          readUnitType = DynamoDBPricingType.PROVISIONED_READ_UNIT_IA
          writeUnitType = DynamoDBPricingType.PROVISIONED_WRITE_UNIT_IA
          break
        default:
          return 0
      }

      const readPricing = await this.getPricing(
        resourceData,
        type,
        readUnitType,
      )
      const writePricing = await this.getPricing(
        resourceData,
        type,
        writeUnitType,
      )

      if (readPricing && writePricing) {
        const readUnitMonthly = readPricing.hourlyCost * 24 * 30
        const writeUnitMonthly = writePricing.hourlyCost * 24 * 30
        return (
          readUnitCapacity * readUnitMonthly +
          writeUnitCapacity * writeUnitMonthly
        )
      }
    }

    return 0
  }

  async getPricing(resourceData: ResourceData, type: string, name: string) {
    const { regionId }: { regionId: string } = resourceData
    return this.prisma.servicePricing.findFirst({
      where: {
        service: ServicePricingServiceType.DYNAMO_DB,
        type: type,
        name: name,
        regionId,
        provider: CloudProvider.AWS,
      },
    })
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_DYNAMO_DB
  }

  async getPeriod(category: ThresholdCategory) {
    if (this.category == ThresholdCategoryEnum.UNDERUTILIZED_DYNAMO_DB) {
      const setting = await this.getSetting()
      const dynamoDbSetting =
        setting[ThresholdCategoryEnum.UNDERUTILIZED_DYNAMO_DB]
      if (dynamoDbSetting.length) {
        const dynamoDbAge = dynamoDbSetting.find(
          (item) =>
            item.thresholdResource.type ==
            ThresholdResourceEnum.UNDERUTILIZED_DYNAMO_DB_AGE,
        )
        if (dynamoDbAge) {
          return dynamoDbAge.value
        }
      }
    }
    return category.period
  }

  async getRules(
    setting,
    resourceData?: ResourceData,
  ): Promise<ThresholdSettingTenantEntity[]> {
    const rules = setting.filter(
      (item) =>
        item.thresholdResource.status &&
        item.thresholdResource.type !=
          ThresholdResourceEnum.UNDERUTILIZED_DYNAMO_DB_AGE,
    )
    return _.sortBy(rules, [(rule) => rule?.thresholdResource?.position])
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_DYNAMO_DB
  }
}
