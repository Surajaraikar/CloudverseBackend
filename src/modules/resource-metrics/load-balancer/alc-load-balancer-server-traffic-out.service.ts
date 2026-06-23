import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { SecurityService } from '../../security/security.service'
import { AlcMetricNameSpaceEnum } from '../base-metrics/alc-base-metrics.service'
import { AlcBaseLoadBalancerService } from './alc-base-load-balancer.service'

@Injectable()
export class AlcLoadBalancerServerOutService extends AlcBaseLoadBalancerService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(
      ResourceTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT,
      AlcMetricNameSpaceEnum.SLB,
      ResourceTypeEnum.CE_LOAD_BALANCER,
      prisma,
      securityService,
    )
  }
}
