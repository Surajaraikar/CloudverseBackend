import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import {
  HuaweiBaseMetricsService,
  HuaweiNameSpace,
} from '../base-metrics/huawei-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class HuaweiDiskWriteBytesMetricsService extends HuaweiBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.DISK_WRITE_BYTES,
      HuaweiNameSpace.ECS,
      securityService,
    )
  }
}
