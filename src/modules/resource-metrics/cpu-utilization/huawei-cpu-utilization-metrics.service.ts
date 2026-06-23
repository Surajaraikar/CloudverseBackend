import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import {
  HuaweiBaseMetricsService,
  HuaweiNameSpace,
} from '../base-metrics/huawei-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class HuaweiCpuUtilizationMetricsService extends HuaweiBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.CPU_UTILIZATION_METRICS,
      HuaweiNameSpace.ECS,
      securityService,
    )
  }
}
