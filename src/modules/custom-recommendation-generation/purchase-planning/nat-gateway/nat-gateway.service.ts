import { ThresholdCategoryEnum } from '@common/enums/threshold-category.enum'
import { GenerationBase } from '@modules/custom-recommendation-generation/base/generation.base'
import { Injectable } from '@nestjs/common'
import { CloudProvider, ResourceData } from '@prisma/client'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { RECOMMENDATION_ACTION_ENUM } from '@common/constants/recommenders.constant'
import { CustomRecommendationSubTypeEnum } from '@common/enums/recommendation-types.enum'
import { RecommendationCategoryEnum } from '@common/enums/recommendation-types.enum'
import { RecommendationPriority } from '@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { RecommendationUncheckedCreateInput } from '@generated/prisma-nestjs-graphql/recommendation/recommendation-unchecked-create.input'
import { CloudRecommendationState } from '@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import {
  VPC_RESOURCE_TYPE_ID,
  SUBNET_RESOURCE_TYPE_ID,
} from '@common/constants/threshold.constant'

@Injectable()
export class PurchasePlanningNatGateway extends GenerationBase {
  constructor() {
    super(
      ThresholdType.PurchasePlanning,
      ThresholdCategoryEnum.PURCHASE_PLANNING_NAT_GATEWAY,
    )
  }

  async generateMany(
    orgId: number,
    jobId: number,
    resourceData: ResourceData[],
  ): Promise<void> {
    const vpcIds = Array.from(
      new Set(resourceData.map((i) => (i.variant as any)?.VpcId)),
    )
    const natAZs = Array.from(new Set(resourceData.map((i) => i.zoneId)))

    const vpcs = await this.prisma.resourceData.findMany({
      where: {
        cloudId: { in: vpcIds },
        jobInfo: {
          integration: {
            orgId: orgId,
          },
          resourceTypeId: VPC_RESOURCE_TYPE_ID,
        },
      },
    })

    for (const vpc of vpcs) {
      const subnets = await this.prisma.resourceData.findMany({
        where: {
          jobInfo: {
            integration: {
              orgId: orgId,
            },
            resourceTypeId: SUBNET_RESOURCE_TYPE_ID,
          },
          variant: {
            path: ['VpcId'],
            equals: vpc.cloudId,
          },
        },
      })

      const activeAZs = Array.from(new Set(subnets.map((i) => i.zoneId)))

      const AZsWithoutNat = activeAZs.filter((i) => !natAZs.includes(i))

      if (AZsWithoutNat.length === 0) {
        continue
      }

      let recommendation: RecommendationUncheckedCreateInput
      if (await this.shouldGenerate(vpc)) {
        if (await this.checkReplicate(vpc)) {
          recommendation = await this.generateCustomRecommendation(
            orgId,
            jobId,
            vpc,
            AZsWithoutNat,
          )
        }
      }

      this.logger.debug(
        `${recommendation
          ? 'Recommendation generated for Nat Gateways with VPC:' +
          vpc.cloudId
          : 'No recommendation generated for Nat Gateways with VPC:' +
          vpc.cloudId
        }`,
      )
      if (recommendation) {
        this.prisma.recommendation
          .create({
            data: recommendation,
          })
          .then(async (recommendation) => {
            this.saveThreholdResult(recommendation).catch((e) =>
              this.logger.warn(e),
            )
          })
          .catch((e) => this.logger.warn(e))
      }
    }
  }

  async generateCustomRecommendation(
    orgId: number,
    jobId: number,
    vpc: ResourceData,
    AZsWithoutNat?: string[],
  ): Promise<RecommendationUncheckedCreateInput> {
    return {
      jobInfoId: jobId,
      resourceDataId: vpc.id,
      title: await this.getTitle(vpc, 0, AZsWithoutNat),
      provider: CloudProvider.AWS,
      priority: RecommendationPriority.MEDIUM,
      recommendationCloudId: vpc.cloudId,
      potentialSaving: 0,
      state: RecommendationState.ACTIVE,
      action: await this.getAction(),
      type: RecommendationType.ASSET,
      cloudState: CloudRecommendationState.ACTIVE,
      isCustom: true,
      regionId: vpc.regionId,
      category: RecommendationCategoryEnum.COST,
      subType: this.getSubType(),
    }
  }

  async getAction(): Promise<string> {
    return RECOMMENDATION_ACTION_ENUM.PURCHASE_PLANNING_NAT_GATEWAY
  }

  async getTitle(
    vpc: ResourceData,
    potentialSaving: number,
    AZsWithoutNat?: string[],
  ): Promise<string> {
    return `Reduce intra-region cost by adding NAT Gateways to availability zones ${AZsWithoutNat?.join(
      ', ',
    )} for VPC ${vpc.cloudId}`
  }

  async getCurrentCost(
    orgId: number,
    resourceData: ResourceData,
  ): Promise<number> {
    return 0
  }

  getSubType(): string {
    return CustomRecommendationSubTypeEnum.PURCHASE_PLANNING_NAT_GATEWAY
  }
}
