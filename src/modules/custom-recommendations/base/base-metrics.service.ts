import {
  Logger,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import moment from 'moment'

import { PrismaService } from '../../prisma/prisma.service'
import {
  Integration,
  ResourceMetricsDaily,
  ThresholdObservation,
} from '@prisma/client'
import { PerformanceMetricsTypeEnum } from '@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { ThresholdObservationCreateDataInterface } from '../interfaces/ThresholdObservationData.interface'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'
import { Prisma } from '@prisma/client'
import * as _ from 'lodash'
import { DataWarehouseService } from '@modules/data-warehouse/data-warehouse.service'
export class SyncThresholdObservationOptions extends SyncOptionBaseType<moment.Moment> {
  cloudIds?: string[]
  startDate?: Date
  endDate?: Date
}

@Injectable()
export class BaseMetricsService {
  @Inject()
  protected readonly prisma: PrismaService
  protected logger = new Logger(BaseMetricsService.name)

  constructor(protected readonly metricTypes: string[]) {}

  private get getMetricTypes(): PerformanceMetricsTypeEnum[] {
    return this.metricTypes
      .map((metricType) => PerformanceMetricsTypeEnum[metricType])
      .filter(Boolean)
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options?: SyncThresholdObservationOptions,
  ) {
    const whereClause = this.buildWhereClause(integration, options)

    const metrics = await this.getMetrics(integration, whereClause)
    if (metrics.length === 0) {
      this.logger.log('No daily metrics found')
      return []
    }

    let thresholdObservationData = (await this.transform(
      integration,
      metrics,
    )) as ThresholdObservation[]

    if (thresholdObservationData.length === 0) {
      this.logger.log('No threshold observation data found')
      return []
    }

    thresholdObservationData = thresholdObservationData.filter(
      (item) => item.value != null && item.value != 0,
    )

    let rangeTime: Date[] = thresholdObservationData.map(
      (item) => new Date(item.datetime),
    )
    rangeTime = _.uniqBy(rangeTime, (date) => date.getTime()).sort(
      (a, b) => a.getTime() - b.getTime(),
    )
    const firstDay = rangeTime[0]
    const lastDay = rangeTime[rangeTime.length - 1]

    await this.prisma.thresholdObservation.deleteMany({
      where: {
        resourceDataId: {
          in: thresholdObservationData.map((item) => item.resourceDataId),
        },
        thresholdResourceId: {
          in: thresholdObservationData.map((item) => item.thresholdResourceId),
        },
        datetime: {
          gte: firstDay,
          lte: lastDay,
        },
      },
    })
    await this.prisma.thresholdObservation
      .createMany({ data: thresholdObservationData, skipDuplicates: true })
      .catch((error) => {
        this.logger.error(
          `Error creating threshold observation`,
          error.stack,
          error,
        )
      })

    return []
  }

  async syncToDataWarehouse(
    dataWarehouse: DataWarehouseService,
    rows: any[],
    table: string,
  ) {
    await dataWarehouse.appendRows(rows, {
      table,
    })
  }

  async getMetrics(
    integration: Integration,
    whereClause: Prisma.ResourceMetricsDailyWhereInput,
  ): Promise<ResourceMetricsDaily[]> {
    try {
      const rawMetricList = await this.prisma.resourceMetricsDaily.findMany({
        where: whereClause,
        include: {
          jobInfo: true,
        },
      })

      return rawMetricList
    } catch (error) {
      this.logger.warn(error)
      return null
    }
  }

  private buildWhereClause(
    integration: Integration,
    options: SyncThresholdObservationOptions,
  ) {
    const { startDate, endDate, cloudIds } = options || {}

    const startQueryDate = startDate
      ? moment.utc(startDate).startOf('day').toDate()
      : moment.utc().subtract(2, 'day').startOf('day').toDate()

    const endQueryDate = endDate
      ? moment.utc(endDate).startOf('day').toDate()
      : moment.utc().startOf('day').toDate()

    const whereClause: Prisma.ResourceMetricsDailyWhereInput = {
      jobInfo: {
        integration: {
          id: integration.id,
        },
      },
      type: { in: this.getMetricTypes },
      datetime: {
        gte: startQueryDate,
        lte: endQueryDate,
      },
    }

    if (cloudIds && cloudIds.length > 0) {
      whereClause.cloudId = {
        in: cloudIds,
      }
    }

    return whereClause
  }

  async transform(
    integration: Integration,
    metrics: ResourceMetricsDaily[],
  ): Promise<ThresholdObservationCreateDataInterface[]> {
    // Override this method.
    this.logger.error(`Method "transform" not implemented!`)
    throw new InternalServerErrorException(
      `Method "transform" not implemented!`,
    )
  }
}
