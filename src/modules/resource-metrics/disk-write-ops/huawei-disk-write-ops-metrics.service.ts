import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import {
  HuaweiBaseMetricsService,
  HuaweiNameSpace,
} from '../base-metrics/huawei-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class HuaweiDiskWriteOpsMetricsService extends HuaweiBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(ResourceTypeEnum.DISK_WRITE_OPS, HuaweiNameSpace.ECS, securityService)
  }
}
