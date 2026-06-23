import { GcpBaseMetricsService } from '../base-metrics/gcp-base-metrics.service'
import { Injectable } from '@nestjs/common'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { SecurityService } from '../../security/security.service'
import { google } from '@google-cloud/monitoring/build/protos/protos'
import Aligner = google.monitoring.v3.Aggregation.Aligner

@Injectable()
export class GcpCloudStorageRequestCountMetricsService extends GcpBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(
      PerformanceMetricsTypeEnum.GCP_CLOUD_STORAGE_REQUEST_COUNT_METRIC,
      securityService,
      Aligner.ALIGN_RATE,
    )
  }
}
