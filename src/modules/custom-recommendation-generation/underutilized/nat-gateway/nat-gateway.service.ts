import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { CloudProvider } from '@prisma/client'
import { BasedRuleBase } from '@modules/custom-recommendation-generation/base/based-rule.base'
import { NAT_GATEWAY_COST_PER_HOUR_FOR_REGION } from '../../idle/idle-nat-gateway/idle-nat-gateway.service'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import {
  AWS_HOURS_IN_MONTH,
  SECONDS_IN_MONTH,
  BYTE_PER_GIGABIT,
  BYTE_PER_MEGABIT,
} from '@common/constants/threshold.constant'
import moment from 'moment'
import { BASED_RULE_TITLE } from '@common/constants/based-rule-description.constant'
import { StringUtils } from '@utils'

const INSTANCE_TYPE_BANDWIDTH_MAPPING = {
  '15 Gigabit': 15 * BYTE_PER_GIGABIT, // 1,875,000,000 bytes
  'Up to 12 Gigabit': 12 * BYTE_PER_GIGABIT, // 1,500,000,000 bytes
  'Up to 25 Gigabit': 25 * BYTE_PER_GIGABIT, // 3,125,000,000 bytes
  '400 Gigabit': 400 * BYTE_PER_GIGABIT, // 50,000,000,000 bytes
  '200000 Megabit': 200000 * BYTE_PER_MEGABIT, // 25,000,000,000 bytes
  '6250 Megabit': 6250 * BYTE_PER_MEGABIT, // 781,250,000 bytes
  '40 Gigabit': 40 * BYTE_PER_GIGABIT, // 5,000,000,000 bytes
  '18750 Megabit': 18750 * BYTE_PER_MEGABIT, // 2,343,750,000 bytes
  'Up to 40000 Megabit': 40000 * BYTE_PER_MEGABIT, // 5,000,000,000 bytes
  'Up to 10 Gigabit': 10 * BYTE_PER_GIGABIT, // 1,250,000,000 bytes
  '800 Gigabit': 800 * BYTE_PER_GIGABIT, // 100,000,000,000 bytes
  'Up to 5 Gigabit': 5 * BYTE_PER_GIGABIT, // 625,000,000 bytes
  '37500 Megabit': 37500 * BYTE_PER_MEGABIT, // 4,687,500,000 bytes
  'Up to 25000 Megabit': 25000 * BYTE_PER_MEGABIT, // 3,125,000,000 bytes
  '12 Gigabit': 12 * BYTE_PER_GIGABIT, // 1,500,000,000 bytes
  '75 Gigabit': 75 * BYTE_PER_GIGABIT, // 9,375,000,000 bytes
  '3200 Gigabit': 3200 * BYTE_PER_GIGABIT, // 400,000,000,000 bytes
  '150000 Megabit': 150000 * BYTE_PER_MEGABIT, // 18,750,000,000 bytes
  '100000 Megabit': 100000 * BYTE_PER_MEGABIT, // 12,500,000,000 bytes
  '1600 Gigabit': 1600 * BYTE_PER_GIGABIT, // 200,000,000,000 bytes
  '30 Gigabit': 30 * BYTE_PER_GIGABIT, // 3,750,000,000 bytes
  '50 Gigabit': 50 * BYTE_PER_GIGABIT, // 6,250,000,000 bytes
  '150 Gigabit': 150 * BYTE_PER_GIGABIT, // 18,750,000,000 bytes
  'Up to 50000 Megabit': 50000 * BYTE_PER_MEGABIT, // 6,250,000,000 bytes
  '35000 Megabit': 35000 * BYTE_PER_MEGABIT, // 4,375,000,000 bytes
  'Low to Moderate': null, // No numeric value
  'Up to 12500 Megabit': 12_500 * BYTE_PER_MEGABIT, // 1,562,500,000 bytes
  'Very Low': null, // No numeric value
  '75000 Megabit': 75000 * BYTE_PER_MEGABIT, // 9,375,000,000 bytes
  '25000 Megabit': 25000 * BYTE_PER_MEGABIT, // 3,125,000,000 bytes
  'Up to 40 Gigabit': 40 * BYTE_PER_GIGABIT, // 5,000,000,000 bytes
  '12500 Megabit': 12500 * BYTE_PER_MEGABIT, // 1,562,500,000 bytes
  '10 Gigabit': 10 * BYTE_PER_GIGABIT, // 1,250,000,000 bytes
  Low: null, // No numeric value
  '56250 Megabit': 56250 * BYTE_PER_MEGABIT, // 7,031,250,000 bytes
  '100 Gigabit': 100 * BYTE_PER_GIGABIT, // 12,500,000,000 bytes
  High: null, // No numeric value
  'Up to 30000 Megabit': 30000 * BYTE_PER_MEGABIT, // 3,750,000,000 bytes
  '50000 Megabit': 50000 * BYTE_PER_MEGABIT, // 6,250,000,000 bytes
  Moderate: null, // No numeric value
  '3125 Megabit': 3125 * BYTE_PER_MEGABIT, // 390,625,000 bytes
  '28125 Megabit': 28125 * BYTE_PER_MEGABIT, // 3,515,625,000 bytes
  'Up to 30 Gigabit': 30 * BYTE_PER_GIGABIT, // 3,750,000,000 bytes
  '22500 Megabit': 22500 * BYTE_PER_MEGABIT, // 2,812,500,000 bytes
  '200 Gigabit': 200 * BYTE_PER_GIGABIT, // 25,000,000,000 bytes
  '300 Gigabit': 300 * BYTE_PER_GIGABIT, // 37,500,000,000 bytes
  '25 Gigabit': 25 * BYTE_PER_GIGABIT, // 3,125,000,000 bytes
  'Up to 50 Gigabit': 50 * BYTE_PER_GIGABIT, // 6,250,000,000 bytes
  '20 Gigabit': 20 * BYTE_PER_GIGABIT, // 2,500,000,000 bytes
  'Up to 15 Gigabit': 15 * BYTE_PER_GIGABIT, // 1,875,000,000 bytes
}

@Injectable()
export class UnderutilizedNatGatewayService extends GenerationBase {
  constructor() {
    super(
      ThresholdType.UnderutilizedIaaS,
      ThresholdCategoryEnum.UNDERUTILIZED_NAT_GATEWAY,
    )
  }

  async generate(
    orgId: number,
    jobId: number,
    resourceData: ResourceData,
  ): Promise<any> {
    const potentialSaving = await this.getPotentialSaving(orgId, resourceData)
    if (potentialSaving <= 0) {
      return undefined
    }

    if (await this.shouldGenerate(resourceData)) {
      if (await this.checkReplicate(resourceData)) {
        return await this.generateCustomRecommendation(
          orgId,
          jobId,
          resourceData,
        )
      }
    }
    return undefined
  }

  async getObservations(
    resourceData: ResourceData,
    lookbackDays: number,
  ): Promise<any[]> {
    const endDate = moment().utc().startOf('day').toISOString()
    const startDate = moment()
      .utc()
      .startOf('day')
      .subtract(lookbackDays, 'days')
      .toISOString()

    // First, count the number of records in the lookback period
    const recordCount = await this.prisma.thresholdObservation.count({
      where: {
        thresholdResource: {
          type: ThresholdResourceEnum.NAT_GATEWAY_NETWORK_TRAFFIC,
        },
        resourceDataId: resourceData.id,
        datetime: {
          gte: startDate,
          lte: endDate,
        },
      },
    })

    // Check if at least 50% of the expected records exist
    const minimumRequiredRecords = Math.ceil(lookbackDays * 0.5)
    if (recordCount < minimumRequiredRecords) {
      return []
    }

    this.logger.log(
      `Fetching observations for ${ThresholdResourceEnum.NAT_GATEWAY_NETWORK_TRAFFIC} with ${recordCount} > ${minimumRequiredRecords} records in the lookback period ${startDate} - ${endDate}`,
    )

    // If there are enough records, fetch the lookback days
    return await this.prisma.thresholdObservation.findMany({
      where: {
        thresholdResource: {
          type: ThresholdResourceEnum.NAT_GATEWAY_NETWORK_TRAFFIC,
        },
        resourceDataId: resourceData.id,
        datetime: {
          lte: endDate,
        },
      },
      orderBy: {
        datetime: 'desc',
      },
      take: lookbackDays,
    })
  }

  async getFirstEquivalentInstanceType(
    resourceData: ResourceData,
  ): Promise<any> {
    const observations = await this.getObservations(resourceData, 90)
    if (observations.length === 0) return 0
    const sumVal = observations.reduce((sum, item) => sum + item.value, 0)
    const avgVal = sumVal / observations.length

    const REVERSED_INSTANCE_TYPE_BANDWIDTH_MAPPING = {}

    for (const [key, value] of Object.entries(
      INSTANCE_TYPE_BANDWIDTH_MAPPING,
    )) {
      if (value !== null) {
        if (!REVERSED_INSTANCE_TYPE_BANDWIDTH_MAPPING[value]) {
          REVERSED_INSTANCE_TYPE_BANDWIDTH_MAPPING[value] = []
        }
        REVERSED_INSTANCE_TYPE_BANDWIDTH_MAPPING[value].push(key)
      }
    }

    const clostestEquivalentBandWidths = Object.keys(
      REVERSED_INSTANCE_TYPE_BANDWIDTH_MAPPING,
    )
      .sort((a, b) => Number(a) - Number(b))
      .map((key) => (Number(key) > avgVal ? key : null))
      .filter(Boolean)

    let matchingTerms = []
    for (const clostestEquivalentBandWidth of clostestEquivalentBandWidths) {
      if (
        REVERSED_INSTANCE_TYPE_BANDWIDTH_MAPPING[clostestEquivalentBandWidth]
      ) {
        matchingTerms = matchingTerms.concat(
          REVERSED_INSTANCE_TYPE_BANDWIDTH_MAPPING[clostestEquivalentBandWidth],
        )
      }
    }

    const firstEquivalentInstanceType =
      await this.prisma.instanceTypeMapping.findFirst({
        where: {
          isDeleted: false,
          provider: CloudProvider.AWS,
          regionId: resourceData.regionId,
          OR: matchingTerms.map((term) => ({
            variant: {
              path: ['product', 'attributes', 'networkPerformance'],
              equals: term,
            },
          })),
        },
      })

    return { firstEquivalentInstanceType, avgVal }
  }

  async getPotentialSaving(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    const { firstEquivalentInstanceType, avgVal } =
      await this.getFirstEquivalentInstanceType(resourceData)

    if (!firstEquivalentInstanceType) return 0

    const natTotalCost = await this.getCurrentCost(orgId, resourceData, avgVal)

    const firstEquivalentInstanceTypeCost =
      firstEquivalentInstanceType.hourlyCost * AWS_HOURS_IN_MONTH

    const saving = natTotalCost - firstEquivalentInstanceTypeCost

    return saving > 0 ? saving : 0
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
    avgVal?: number,
  ): Promise<number> {
    let averageValue = avgVal
    if (averageValue === undefined) {
      const observations = await this.getObservations(resourceData, 90)
      if (observations.length === 0) return 0
      const sumVal = observations.reduce((sum, item) => sum + item.value, 0)
      averageValue = sumVal / observations.length
    }

    const natHourlyCost =
      NAT_GATEWAY_COST_PER_HOUR_FOR_REGION[resourceData.regionId] || 0

    const natGBPerMonth = (averageValue * SECONDS_IN_MONTH) / 1000000000

    const natRunningCost = natHourlyCost * AWS_HOURS_IN_MONTH

    const natBandwidthCost = natHourlyCost * natGBPerMonth

    return natRunningCost + natBandwidthCost
  }

  async getAction(resourceData: ResourceData): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.UNDERUTILIZED_NAT_GATEWAY
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.UNDERUTILIZED_NAT_GATEWAY
  }

  async getTitle(
    resourceData: ResourceData,
    potentialSaving: number = 0,
  ): Promise<string> {
    const { firstEquivalentInstanceType } =
      await this.getFirstEquivalentInstanceType(resourceData)
    const title =
      BASED_RULE_TITLE[ThresholdCategoryEnum.UNDERUTILIZED_NAT_GATEWAY].RUNNING
    const txt = StringUtils.replaceString(title, {
      '{{cost}}':
        potentialSaving === 0 ? 'cost' : `$${potentialSaving} / Month`,
      '{{instanceType}}': firstEquivalentInstanceType.name,
      '{{cloudId}}': resourceData.cloudId,
      '{{action}}': await this.getActionTitle(resourceData),
    })

    return txt
  }
}
