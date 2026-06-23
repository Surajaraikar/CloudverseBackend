import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import {
  HuaweiBaseMetricsService,
  HuaweiNameSpace,
} from '../base-metrics/huawei-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class HuaweiVolumeWriteBytesMetricsService extends HuaweiBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.VOLUME_WRITE_BYTES,
      HuaweiNameSpace.EVS,
      securityService,
      'sum',
    )
  }
}
