import { Injectable } from '@nestjs/common'
import {
  AzureBaseMetricsService,
  AzureMetricListDatumInterface,
} from '@modules/resource-metrics/base-metrics/azure-base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { SecurityService } from '../../security/security.service'
import { Integration } from '@prisma/client'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { MonitorClient } from '@azure/arm-monitor'
import { AzureUtils } from '@utils'
import _ from 'lodash'
import moment from 'moment'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

@Injectable()
export class AzureThroughputMetricsService extends AzureBaseMetricsService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(prisma, AZURE_METRIC_NAMES.DISK_THROUGHPUT, securityService)
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options?: SyncPerformanceMetricsOptionsDto,
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const { tenantId, subscriptionId, clientId, clientSecret } =
      decryptedCredentials as AzureCredentialsInterface

    const advisorClient = new MonitorClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      subscriptionId,
    )
    // Get list resource ids from the database
    const listResourceIds = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
            resourceType: {
              name: ResourceTypeEnum.CE_VOLUME,
            },
          },
          isDeleted: false,
        },
        select: {
          cloudId: true,
          variant: true,
        },
      })
    if (!listResourceIds.length) {
      return []
    }

    const [start, end] =
      this.buildParamsGetMetricStatisticsCommandInput(options)

    const interval = 'PT1H' // 1 hour

    const mappingMaxThroughput = {}
    // diskMBpsReadWrite
    // Fetch all the metrics for the list of resourceIds
    const readMetrics: AzureMetricListDatumInterface[] = []
    const writeMetrics: AzureMetricListDatumInterface[] = []
    for (const resourceId of listResourceIds) {
      try {
        const variant: any = resourceId.variant
        const cloudId = resourceId.cloudId
        if (!variant?.diskMBpsReadWrite) {
          continue
        }

        mappingMaxThroughput[cloudId] =
          (variant?.diskMBpsReadWrite || 0) * 1048576
        const readResult = await advisorClient.metrics.list(cloudId, {
          timespan: `${start.toISOString()}/${end.toISOString()}`,
          interval,
          metricnames: AZURE_METRIC_NAMES.COMPOSITE_DISK_READ_BYTES,
          aggregation: 'average',
        })
        readMetrics.push({
          cloudId: resourceId.cloudId,
          ...readResult,
        })

        const writeResult = await advisorClient.metrics.list(cloudId, {
          timespan: `${start.toISOString()}/${end.toISOString()}`,
          interval,
          metricnames: AZURE_METRIC_NAMES.COMPOSITE_DISK_WRITE_BYTES,
          aggregation: 'average',
        })
        writeMetrics.push({
          cloudId: resourceId.cloudId,
          ...writeResult,
        })
      } catch (e) {
        this.logger.error(
          e.message,
          e.stack,
          'AzureBaseMetricsService:fetchAll',
          resourceId.cloudId,
        )
      }
    }

    const transformed = []

    const readTransformed = await this.transform(jobInfoId, readMetrics)
    const readMapping = {}
    readTransformed.forEach((item) => {
      const key = `${moment(item.datetime).format('YYYY-MM-DD HH:mm')}_${
        item.cloudId
      }`
      readMapping[key] = item
    })

    const writeTransformed = await this.transform(jobInfoId, writeMetrics)
    writeTransformed.forEach((item) => {
      const key = `${moment(item.datetime).format('YYYY-MM-DD HH:mm')}_${
        item.cloudId
      }`
      if (readMapping[key]) {
        const avgValue = (item.avgValue + readMapping[key].avgValue) / 2
        const averageUtilPercent = _.cloneDeep(item)
        averageUtilPercent.type = PerformanceMetricsTypeEnum.DISK_THROUGHPUT
        averageUtilPercent.unit = 'Percent'
        averageUtilPercent.avgValue =
          (avgValue / mappingMaxThroughput[item.cloudId]) * 100

        transformed.push(averageUtilPercent)
      }
    })
    return transformed
  }
}
