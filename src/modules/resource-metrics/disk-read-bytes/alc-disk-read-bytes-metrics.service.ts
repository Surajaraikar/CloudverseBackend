import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import { SecurityService } from '../../security/security.service'
import {
  AlcBaseMetricsService,
  AlcMetricNameSpaceEnum,
} from '../base-metrics/alc-base-metrics.service'

@Injectable()
export class AlcDiskReadBytesMetricsService extends AlcBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.DISK_READ_BYTES,
      AlcMetricNameSpaceEnum.ESC,
      securityService,
    )
  }
}
