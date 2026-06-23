import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'
import { PrismaService } from '@modules/prisma/prisma.service';
import { RecommendationPriority } from '@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { RecommendationCategoryEnum } from '@common/enums/recommendation-types.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { CloudRecommendationState } from '@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import moment from 'moment';

@Injectable()
export class DataTransferService implements RecommenderInterface {
  private readonly logger = new Logger(DataTransferService.name)
  constructor(
    private readonly prisma: PrismaService,
) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    const data = await this.getUsageData(integration.id, integration.provider);
    const recommendations: RecommendationCreateInterface[] = []
    for (const item of data) {
      const transferType = item.transferType;

      switch (transferType) {
        case 'INTERNET_EGRESS':
          await this.processInternetEgress(item, jobInfoId, integration, recommendations);
          break;
        case 'CROSS_REGION_OUTBOUND':
          await this.processCrossRegionOutbound(item, jobInfoId, integration, recommendations);
          break;
        case 'CROSS_REGION_INBOUND':
          await this.processCrossRegionInbound(item, jobInfoId, integration, recommendations);
          break;
        case 'INTRA_REGION':
          await this.processIntraRegion(item, jobInfoId, integration, recommendations);
          break;
        case 'INTERNET_INGRESS':
          await this.processInternetIngress(item, jobInfoId, integration, recommendations);
          break;
        case 'UNKNOWN':
        default:
          await this.processUnknownTransferType(item, jobInfoId, integration, recommendations);
          break;
      }
    }

    // Process recommendations - update existing or create new ones
    const processedRecommendations: RecommendationCreateInterface[] = [];

    for (const recommendation of recommendations) {
      const existingRecommendation = await this.prisma.recommendation.findFirst({
        where: {
          subType: recommendation.subType,
          recommendationCloudId: recommendation.recommendationCloudId,
          variant: {
            path: ['sourceRegion'],
            equals: recommendation.variant.sourceRegion
          },
          AND: {
            variant: {
              path: ['destinationRegion'],
              equals: recommendation.variant.destinationRegion
            }
          }
        }
      });

      if (existingRecommendation) {
        // If potentialSaving matches, just update the updatedAt timestamp
        if (existingRecommendation.potentialSaving === recommendation.potentialSaving) {
          await this.prisma.recommendation.update({
            where: { id: existingRecommendation.id },
            data: { updatedAt: new Date() }
          });
        } else {
          // If potentialSaving doesn't match, update it along with other fields
          await this.prisma.recommendation.update({
            where: { id: existingRecommendation.id },
            data: {
              potentialSaving: recommendation.potentialSaving,
              title: recommendation.title,
              description: recommendation.description,
              updatedAt: new Date()
            }
          });
        }
      } else {
        // Create new recommendation if it doesn't exist
        await this.prisma.recommendation.create({
          data: recommendation
        });
        processedRecommendations.push(recommendation);
      }
    }

    return [];
  }

  async getUsageData(integrationId: number, provider: string) {
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(now.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    const groupedData = await this.prisma.dataTransfer.groupBy({
      by: ['accountId', 'currency', 'volumeUnit', 'transferType', 'sourceRegion', 'destinationRegion'],
      where: {
        integrationId,
        provider,
        costAmount: {
          gt: 0
        },
        usageDate: {
          gte: thirtyDaysAgo,
          lte: now
        }
      },
      _sum: {
        costAmount: true,
        usageVolume: true
      },
      _count: {
        id: true
      }
    });

    // Round decimals to 2 decimal places and filter out items with 0 cost amount
    return groupedData.map(item => ({
      ...item,
      _sum: {
        costAmount: item._sum.costAmount ? Number(item._sum.costAmount.toFixed(2)) : null,
        usageVolume: item._sum.usageVolume ? Number(item._sum.usageVolume.toFixed(2)) : null
      }
    })).filter(item => item._sum.costAmount && item._sum.costAmount > 0);
  }

  private getCloudProvider(provider: string): CloudProvider {
    switch (provider.toUpperCase()) {
      case 'AWS':
        return CloudProvider.AWS;
      case 'AZURE':
        return CloudProvider.AZURE;
      case 'GCP':
        return CloudProvider.GCP;
      default:
        return CloudProvider.AWS; // Default fallback
    }
  }

  private async createRecommendation(
    item: any,
    jobInfoId: number,
    integration: Integration,
    transferType: string,
    title: string,
    description: string,
    action: string
  ): Promise<RecommendationCreateInterface> {
    const provider = this.getCloudProvider(integration.provider);
    const currentCost = await this.getCurrentCost(
      integration.id,
      item.accountId,
      item.sourceRegion,
      item.destinationRegion
    );
    return {
      jobInfoId: jobInfoId,
      resourceDataId: null,
      title,
      description,
      provider: provider,
      priority: RecommendationPriority.MEDIUM,
      recommendationCloudId: item.accountId,
      currentCost,
      potentialSaving: item._sum.costAmount,
      state: RecommendationState.ACTIVE,
      action,
      type: RecommendationType.ACCOUNT,
      cloudState: CloudRecommendationState.ACTIVE,
      isCustom: true,
      regionId: item.sourceRegion,
      category: RecommendationCategoryEnum.COST,
      subType: transferType,
      variant: { 
        sourceRegion: item.sourceRegion, 
        destinationRegion: item.destinationRegion,
        currentMonthlyCost: currentCost,
        savingsPercentage: currentCost > 0 ? `${((item._sum.costAmount / currentCost) * 100).toFixed(1)}%` : 'N/A',  // ADD
        usageVolume: `${item._sum.usageVolume} ${item.volumeUnit}`,
        transferType: transferType
      }
    };
  }

  private async processInternetEgress(item: any, jobInfoId: number, integration: Integration, recommendations: RecommendationCreateInterface[]): Promise<void> {
    this.logger.log(`Processing INTERNET_EGRESS transfer type for integration ${integration.id}`);
     const rec = await this.createRecommendation(
      item,
      jobInfoId,
      integration,
      'INTERNET_EGRESS_DATA_TRANSFER',
      `Save upto $${item._sum.costAmount} in Data Transfer for account id: ${item.accountId} by implementing CDN at ${item.sourceRegion}`,
      `${item._sum.usageVolume} ${item.volumeUnit} data was transfered from ${item.sourceRegion} to ${item.destinationRegion}, you can save upto $${item._sum.costAmount} in Data Transfer by implementing CDN at ${item.sourceRegion}`,
      'Implement CDN to Save Cost'
    );

    recommendations.push(rec);
  }

  private async processCrossRegionOutbound(item: any, jobInfoId: number, integration: Integration, recommendations: RecommendationCreateInterface[]): Promise<void> {
    this.logger.log(`Processing CROSS_REGION_OUTBOUND transfer type for integration ${integration.id}`);

    const rec = await this.createRecommendation(
      item,
      jobInfoId,
      integration,
      'CROSS_REGION_OUTBOUND_DATA_TRANSFER',
      `Save upto $${item._sum.costAmount} in Data Transfer for account id: ${item.accountId} by moving resource from ${item.sourceRegion} and ${item.destinationRegion} into the same region`,
      `${item._sum.usageVolume} ${item.volumeUnit} data was transfered from ${item.sourceRegion} to ${item.destinationRegion}, you can save upto $${item._sum.costAmount} in Data Transfer by moving resource into the same region`,
      'Bring resources together to save cost'
    );

    recommendations.push(rec);
  }

  private async processCrossRegionInbound(item: any, jobInfoId: number, integration: Integration, recommendations: RecommendationCreateInterface[]): Promise<void> {
    this.logger.log(`Processing CROSS_REGION_INBOUND transfer type for integration ${integration.id}`);
    const rec = await this.createRecommendation(
      item,
      jobInfoId,
      integration,
      'CROSS_REGION_INBOUND_DATA_TRANSFER',
      `Save upto $${item._sum.costAmount} in Data Transfer for account id: ${item.accountId} by moving resource from ${item.sourceRegion} and ${item.destinationRegion} into the same region`,
      `${item._sum.usageVolume} ${item.volumeUnit} data was transfered from ${item.sourceRegion} to ${item.destinationRegion}, you can save upto $${item._sum.costAmount} in Data Transfer by moving resource into the same region`,
      'Bring resources together to save cost'
    );

    recommendations.push(rec);
  }

  private async processIntraRegion(item: any, jobInfoId: number, integration: Integration, recommendations: RecommendationCreateInterface[]): Promise<void> {
    this.logger.log(`Processing INTRA_REGION transfer type for integration ${integration.id}`);
    const rec = await this.createRecommendation(
      item,
      jobInfoId,
      integration,
      'INTRA_REGION_DATA_TRANSFER',
      `Save upto $${item._sum.costAmount} in Data Transfer for account id: ${item.accountId} by moving resources into the same Availability Zone for region: ${item.sourceRegion} `,
      `${item._sum.usageVolume} ${item.volumeUnit} data was transfered within ${item.sourceRegion}, between different Availability Zone, you can save upto $${item._sum.costAmount} in Data Transfer by moving resource into the same Availability Zone`,
      'Bring resources together to save cost'
    );

    recommendations.push(rec);
  }

  private async processInternetIngress(item: any, jobInfoId: number, integration: Integration, recommendations: RecommendationCreateInterface[]): Promise<void> {
    this.logger.log(`Processing INTERNET_INGRESS transfer type for integration ${integration.id}`);
    this.logger.log("This is usaually free, skipping this")
  }

  private async processUnknownTransferType(item: any, jobInfoId: number, integration: Integration, recommendations: RecommendationCreateInterface[]): Promise<void> {
    this.logger.warn(`Processing UNKNOWN transfer type for integration ${integration.id}`);
    this.logger.log("This is failsafe, skipping this")
  }
  
  private async getCurrentCost(
    integrationId: number,
    accountId: string,
    sourceRegion: string,
    destinationRegion: string,
  ): Promise<number> {
    try {
      const now = new Date();
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(now.getDate() - 30);
      thirtyDaysAgo.setHours(0, 0, 0, 0);

      const totalCost = await this.prisma.dataTransfer.groupBy({
        by: ['accountId', 'sourceRegion', 'destinationRegion'],
        where: {
          integrationId,
          accountId,
          sourceRegion,
          destinationRegion,
          costAmount: { gt: 0 },
          usageDate: {
            gte: thirtyDaysAgo,
            lte: now
          }
        },
        _sum: {
          costAmount: true
        }
      });

      const monthlyCost = totalCost[0]?._sum.costAmount ?? 0;
      
      this.logger.debug({
        describe: 'getCurrentCost',
        integrationId,
        accountId,
        sourceRegion,
        destinationRegion,
        monthlyCost
      });

      return Number(monthlyCost.toFixed(2));
    } catch (error) {
      this.logger.warn(`Failed to calculate currentCost for ${accountId} ${sourceRegion}→${destinationRegion}: ${error.message}`);
      return 0;
    }
  }
} 
