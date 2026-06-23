import { Module } from '@nestjs/common'
import {AzAppService} from './az-app-service.service'
import {AzAppServiceIdleRecommender} from './idle/az-app-service-idle.service'
import {AzAppServiceUnderutilizedRecommender} from './underutilized/az-app-service-underutilized.service'
import {AzAppServicePurchasePlanningRecommender} from './purchase-planning/service'
import { PrismaModule } from '../../prisma/prisma.module'
@Module({
  imports: [PrismaModule],
  providers: [AzAppService, AzAppServiceIdleRecommender, AzAppServiceUnderutilizedRecommender, AzAppServicePurchasePlanningRecommender],
  exports: [AzAppService],
})
export class AzAppServiceModule {}