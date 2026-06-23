import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { PrismaService } from '@modules/prisma/prisma.service'
import { SecurityService } from '../../security/security.service'
import { Injectable } from '@nestjs/common'
import { AlcMetricNameSpaceEnum } from '../base-metrics/alc-base-metrics.service'
import { AlcBaseLoadBalancerService } from './alc-base-load-balancer.service'

@Injectable()
export class AlcLoadBalancerNetworkInService extends AlcBaseLoadBalancerService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(
      ResourceTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN,
      AlcMetricNameSpaceEnum.NLB,
      ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK,
      prisma,
      securityService,
    )
  }
}
