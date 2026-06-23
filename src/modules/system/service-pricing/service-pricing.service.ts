import { Injectable, Logger } from '@nestjs/common'
import { DynamoDBPricingService } from './dynamo-db/dynamo-db-pricing.service'
import { VolumePricingService } from './volume/volume-pricing.service'

@Injectable()
export class ServicePricingService {
  constructor(
    private readonly dynamoDBPricing: DynamoDBPricingService,
    private readonly volumePricing: VolumePricingService,
  ) {}

  private logger = new Logger(ServicePricingService.name)

  async syncServicePricing() {
    this.logger.log('Start sync service pricing type')
    await this.dynamoDBPricing.saveToDB()
    await this.volumePricing.saveToDB()
  }
}
