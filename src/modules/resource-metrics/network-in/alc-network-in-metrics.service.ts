import { ResourceTypeEnum } from '../../../common/enums/resource-types.enum'
import { Injectable } from '@nestjs/common'
import {
  AlcBaseMetricsService,
  AlcMetricNameSpaceEnum,
} from '../base-metrics/alc-base-metrics.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AlcNetworkInMetricsService extends AlcBaseMetricsService {
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.NETWORK_IN,
      AlcMetricNameSpaceEnum.ESC,
      securityService,
    )
  }
}
