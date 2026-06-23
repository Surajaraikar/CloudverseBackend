import { Injectable, Logger } from '@nestjs/common'
import { Integration, CloudProvider } from '@prisma/client'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'
import { AhbAzureService } from './azure/ahb-azure.service'

@Injectable()
export class AhbService implements RecommenderInterface {
  private readonly logger = new Logger(AhbService.name)

  constructor(private readonly ahbAzureService: AhbAzureService) {
    this.logger.log('AhbService initialized successfully');
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    console.log("integration provider check", integration.provider);
    switch (integration.provider) {
      case CloudProvider.AZURE:
        return await this.ahbAzureService.fetchAll(jobInfoId, integration)
      default:
        this.logger.warn(`AHB recommendation not supported for provider ${integration.provider}`)
        return []
    }
  }
} 