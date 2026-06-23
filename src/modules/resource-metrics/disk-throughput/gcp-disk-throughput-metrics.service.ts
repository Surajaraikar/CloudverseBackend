import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { Injectable } from '@nestjs/common'
import {
  GCP_PERFORMANCE_METRICS_TYPE_URI_ENUM,
  GcpBaseMetricsService,
} from '@modules/resource-metrics/base-metrics/gcp-base-metrics.service'
import { SecurityService } from '../../security/security.service'
import _ from 'lodash'
import moment from 'moment'
import { Integration } from '@prisma/client'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { google } from '@google-cloud/monitoring/build/protos/protos'
import Aligner = google.monitoring.v3.Aggregation.Aligner
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import { MetricServiceClient } from '@google-cloud/monitoring'
import { compute_v1 } from 'googleapis'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import GcpUtils from '@utils/gcp.utils'

@Injectable()
export class GcpDiskThroughputMetricsService extends GcpBaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {
    super(PerformanceMetricsTypeEnum.DISK_THROUGHPUT, securityService)
  }
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options: SyncPerformanceMetricsOptionsDto = {
      granularity: RecommendationChartGranularityEnum.HOURLY,
    },
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const {
      cloudIdentity: project,
      credentials,
      id: integrationId,
    } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new MetricServiceClient({
      credentials: decryptedCredentials as any,
    })

    const resources = await this.prisma.resourceData.findMany({
      where: {
        jobInfo: {
          integrationId,
          resourceType: {
            name: ResourceTypeEnum.CE_VOLUME,
          },
        },
        isDeleted: false,
      },
    })

    if (resources.length) {
      // detail projects/cloudverse-2022/zones/us-central1-a/disks/disk-1
      const { cloudIdentity: project, credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const auth = GcpUtils.GoogleAPIAuth(decryptedCredentials)
      const clientDisk = new compute_v1.Resource$Disks({
        _options: {
          auth: auth,
        },
      })

      const mappingMaxThroughput = {}
      // const mappingVolume = {}
      for (let i = 0; i < resources.length; i++) {
        const resource = resources[i]
        const { data }: { data: any } = await clientDisk.get({
          project: project,
          zone: resource.zoneId,
          disk: resource.cloudId,
        })

        if (data && data?.provisionedThroughput) {
          // convert MB to byte
          mappingMaxThroughput[resource.cloudId] =
            Number(data.provisionedThroughput) * 1048576
        }
      }

      const [start, end, period] =
        this.buildParamsGetMetricStatisticsCommandInput(options)
      const alignmentPeriod = period + 's'
      // read compute.googleapis.com/instance/disk/read_bytes_count
      const [readResult] = await client.listTimeSeries({
        interval: {
          startTime: {
            seconds: start.toDate().getTime() / 1000,
            nanos: 1,
          },
          endTime: {
            seconds: end.toDate().getTime() / 1000,
            nanos: 1,
          },
        },
        aggregation: {
          alignmentPeriod: {
            seconds: alignmentPeriod,
          },
          perSeriesAligner: Aligner.ALIGN_MEAN,
        },
        filter: `metric.type = "${GCP_PERFORMANCE_METRICS_TYPE_URI_ENUM.DISK_READ_BYTES}"`,
        name: this.buildProjectRecommenderParent(project),
      })
      const readTransformed = await this.transform(jobInfoId, readResult)

      // write compute.googleapis.com/instance/disk/write_bytes_count
      const [writeResult] = await client.listTimeSeries({
        interval: {
          startTime: {
            seconds: start.toDate().getTime() / 1000,
            nanos: 1,
          },
          endTime: {
            seconds: end.toDate().getTime() / 1000,
            nanos: 1,
          },
        },
        aggregation: {
          alignmentPeriod: {
            seconds: alignmentPeriod,
          },
          perSeriesAligner: Aligner.ALIGN_MEAN,
        },
        filter: `metric.type = "${GCP_PERFORMANCE_METRICS_TYPE_URI_ENUM.DISK_WRITE_BYTES}"`,
        name: this.buildProjectRecommenderParent(project),
      })
      const writeTransformed = await this.transform(jobInfoId, writeResult)

      const transformed = []
      const readMapping = {}
      readTransformed.forEach((item) => {
        const key = `${moment(item.datetime).format('YYYY-MM-DD HH:mm')}_${
          item.cloudId
        }`
        readMapping[key] = item
      })
      writeTransformed.forEach((item) => {
        const key = `${moment(item.datetime).format('YYYY-MM-DD HH:mm')}_${
          item.cloudId
        }`
        if (readMapping[key]) {
          const maxThroughput =
            mappingMaxThroughput[item.cloudId] ||
            item.avgValue + readMapping[key].avgValue
          const avgValue = (item.avgValue + readMapping[key].avgValue) / 2
          const averageUtilPercent = _.cloneDeep(item)
          // averageUtilPercent.cloudId = mappingVolume[item.cloudId]
          averageUtilPercent.type = PerformanceMetricsTypeEnum.DISK_THROUGHPUT
          averageUtilPercent.unit = 'Percent'
          averageUtilPercent.avgValue = (avgValue / maxThroughput) * 100
          transformed.push(averageUtilPercent)
        }
      })

      return transformed
    }

    return []
  }
}
