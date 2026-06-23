import { IdleVmService } from '../idle-vm/idle-vm.service'
import { Injectable, Logger } from '@nestjs/common'
import { RecommendationTypeEnum, RevertRecommendationTypeEnum } from '@common/enums/recommendation-types.enum'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { RightSizingVmService } from '../rightsizing-vm/rightsizing-vm.service'
import { IdlePdService } from '../idle-pd/idle-pd.service'
import { IdleImageService } from '../idle-image/idle-image.service'
import { IdleIpAddressService } from '../idle-ip-address/idle-ip-address.service'
import { ISyncFactory } from '../../base/sync-factory.interface'
import { PurchasePlanningService } from '../purchase-planning/purchase-planning.service'
import { AdvisorCheckService } from '@modules/recommendations/advisor-check/advisor-check.service'

@Injectable()
export class RecommendationFactory implements ISyncFactory {
  constructor(
    private idleVmService: IdleVmService,
    private idlePdService: IdlePdService,
    private idleImageService: IdleImageService,
    private idleIpAddressService: IdleIpAddressService,
    private rightSizingVmService: RightSizingVmService,
    private purchasePlanningService: PurchasePlanningService,
    private advisorCheckService: AdvisorCheckService,
  ) {}

  private logger = new Logger(RecommendationFactory.name)

  getCloudService(name: string): RecommenderInterface {
    this.logger.log(`Recommendation Type: ${name}`)
    
    // Translate ResourceTypeEnum name to RecommendationTypeEnum value
    const recommendationType = RevertRecommendationTypeEnum[name] || name
    this.logger.log(`Translated to: ${recommendationType}`)
    
    switch (recommendationType) {
      case RecommendationTypeEnum.IDLE_VM:
        return this.idleVmService
      case RecommendationTypeEnum.IDLE_PD:
        return this.idlePdService
      case RecommendationTypeEnum.IDLE_IMAGE:
        return this.idleImageService
      case RecommendationTypeEnum.IDLE_IP_ADDRESS:
        return this.idleIpAddressService
      case RecommendationTypeEnum.RIGHTSIZING:
        return this.rightSizingVmService
      case RecommendationTypeEnum.PURCHASE_PLANNING:
        return this.purchasePlanningService
      case RecommendationTypeEnum.ADVISOR_CHECK:
        return this.advisorCheckService
      default:
        this.logger.warn(`Service ${recommendationType} not found!`)
        return null
    }
  }
}