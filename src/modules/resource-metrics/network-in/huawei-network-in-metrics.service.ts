import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import {
  HuaweiBaseMetricsService,
  HuaweiNameSpace,
} from '../base-metrics/huawei-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class HuaweiNetworkInMetricsService extends HuaweiBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(ResourceTypeEnum.NETWORK_IN, HuaweiNameSpace.ECS, securityService)
  }
}
