import { Injectable } from '@nestjs/common'
import { AzureBaseMetricsService } from '@modules/resource-metrics/base-metrics/azure-base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'
import { AZURE_METRIC_NAMES } from '@common/enums/azure-metricnames.enum'
import { SecurityService } from '../../security/security.service'
import { Integration } from '@prisma/client'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { AzureUtils } from '@utils'
import {
  LogsQueryClient,
  LogsQueryResult,
  LogsQuerySuccessfulResult,
  LogsTable,
} from '@azure/monitor-query'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'

@Injectable()
export class AzureDiskUsedPercentMetricsService extends AzureBaseMetricsService {
  constructor(prisma: PrismaService, securityService: SecurityService) {
    super(
      prisma,
      AZURE_METRIC_NAMES.DISK_USED_PERCENT,
      securityService,
      'total',
    )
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
    const credential = AzureUtils.getClientSecretCredential(
      tenantId,
      clientId,
      clientSecret,
    )
    const listResourceIds = await this.prisma
      .withExtension()
      .resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
            resourceType: {
              name: ResourceTypeEnum.CE_INSTANCE,
            },
          },
          isDeleted: false,
        },
      })

    if (!listResourceIds.length) {
      return []
    }

    const [start, end] =
      this.buildParamsGetMetricStatisticsCommandInput(options)

    const logsQueryClient = new LogsQueryClient(credential, {})
    const query = `
    InsightsMetrics
    | where Origin == 'vm.azm.ms'
    | where Namespace == 'LogicalDisk'
    | where Name == 'FreeSpacePercentage'
    | where Tags == '{"vm.azm.ms/mountId":"/"}'
    `

    const transformed = []
    for (let i = 0; i < listResourceIds.length; i++) {
      const variant: any = listResourceIds[i].variant
      let diskCloudId = variant?.storageProfile?.osDisk?.managedDisk?.id || ''
      if (!diskCloudId) {
        continue
      }
      const mcpCloudId = await this.prisma.resourceData.findFirst({
        where: {
          cloudId: {
            equals: diskCloudId,
            mode: 'insensitive',
          },
          jobInfo: {
            integrationId: integration.id,
            resourceType: {
              name: ResourceTypeEnum.CE_VOLUME,
            },
          },
          isDeleted: false,
        },
      })
      diskCloudId = mcpCloudId?.cloudId || diskCloudId

      const cloudId = listResourceIds[i].cloudId
      const regionId = listResourceIds[i].regionId
      const results: LogsQueryResult = await logsQueryClient.queryResource(
        cloudId.toLocaleLowerCase(),
        query,
        {
          startTime: start.toDate(),
          endTime: end.toDate(),
        },
      )
      const { tables }: { tables: LogsTable[] } =
        results as LogsQuerySuccessfulResult
      tables.forEach((data) => {
        const { rows, columnDescriptors } = data
        let valueIdx, timeIdx
        for (let i = 0; i < columnDescriptors.length; i++) {
          const column = columnDescriptors[i]
          if (column.name === 'TimeGenerated') {
            timeIdx = i
          } else if (column.name === 'Val') {
            valueIdx = i
          }
        }

        if (rows?.length) {
          rows.forEach((item) => {
            const avgValue = 100 - Number(item[valueIdx])
            const datetime = new Date(String(item[timeIdx]))
            const option = {
              jobInfoId,
              type: PerformanceMetricsTypeEnum.DISK_USED_PERCENT,
              regionId: regionId,
              cloudId: diskCloudId,
              datetime,
              avgValue,
              unit: 'Percent',
            }
            transformed.push(option)
          })
        }
      })
    }

    return transformed
  }
}
