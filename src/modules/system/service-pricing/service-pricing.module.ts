import { Module } from '@nestjs/common'
import { ServicePricingService } from './service-pricing.service'
import { DynamoDBPricingService } from './dynamo-db/dynamo-db-pricing.service'
import { VolumePricingService } from './volume/volume-pricing.service'

@Module({
  providers: [
    ServicePricingService,
    DynamoDBPricingService,
    VolumePricingService,
  ],
  exports: [ServicePricingService],
})
export class ServicePricingModule {}
