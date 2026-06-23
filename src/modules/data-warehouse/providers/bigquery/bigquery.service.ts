import { Injectable, Logger } from '@nestjs/common'
import { BigQuery } from '@google-cloud/bigquery'
import { adapt, managedwriter } from '@google-cloud/bigquery-storage'
import { ThresholdResourceEnum } from '@common/enums/threshold-resource.enum'
import { DEFAULT_NUMBER_FORECAST_POINTS_DAILY } from '@common/constants/metrics-config.constant'
import {
  AnomalyGranularityEnum,
  CostTypeEnum,
} from '@common/enums/cost-groupby.enum'
const { WriterClient, JSONWriter } = managedwriter

const BATCH_SIZE = 50000
const LOCATION = 'us-central1'
@Injectable()
export class BigQueryService {
  private readonly logger = new Logger(BigQueryService.name)
  private readonly bigquery: BigQuery
  private readonly projectId: string
  private readonly datasetId: string
  private readonly forecastDatasetId: string

  constructor() {
    this.projectId = process.env.BIGQUERY_PROJECT_ID
    this.datasetId = process.env.BIGQUERY_DATASET_ID
    this.forecastDatasetId = process.env.BIGQUERY_FORECAST_DATASET_ID
    this.bigquery = new BigQuery({
      projectId: this.projectId,
    })
  }

  private constructDestinationTablePath(dataset: string, table: string) {
    return `${process.env.BIGQUERY_PROJECT_ID}.${dataset}.${table}`
  }

  async bulkInsertRows(
    rowsToInsert: Record<string, any>[],
    { dataset = this.datasetId, table }: { dataset?: string; table: string },
  ) {
    const destinationTable = `projects/${process.env.BIGQUERY_PROJECT_ID}/datasets/${dataset}/tables/${table}`
    const writeClient = new WriterClient({
      projectId: process.env.BIGQUERY_PROJECT_ID,
    })

    try {
      const writeStream = await writeClient.getWriteStream({
        streamId: `${destinationTable}/streams/_default`,
        view: 'FULL',
      } as any)
      const protoDescriptor = adapt.convertStorageSchemaToProto2Descriptor(
        writeStream.tableSchema,
        'root',
      )

      const connection = await writeClient.createStreamConnection({
        streamId: managedwriter.DefaultStream,
        destinationTable,
      })
      const streamId = connection.getStreamId()

      const writer = new JSONWriter({
        streamId,
        connection,
        protoDescriptor,
      } as any)

      const pendingWrites = []

      for (let i = 0; i < rowsToInsert.length; i += BATCH_SIZE) {
        const batch = rowsToInsert.slice(i, i + BATCH_SIZE)
        const pw = writer.appendRows(batch)
        pendingWrites.push(pw)
      }

      await Promise.all(pendingWrites.map((pw) => pw.getResult()))
      writeClient.close()
      this.logger.log(
        `Inserted ${rowsToInsert.length} rows to ${table} successfully`,
      )
      return true
    } catch (err) {
      this.logger.error('Error bulk inserting rows to BigQuery:', err)
      writeClient.close()
      return false
    }
  }

  async bulkDeleteRows(
    deleteOptions: { dateName: string; start: Date; end: Date },

    { dataset = this.datasetId, table }: { dataset?: string; table: string },
  ): Promise<boolean> {
    const { dateName, start, end } = deleteOptions
    const query = `DELETE FROM \`${this.constructDestinationTablePath(
      dataset,
      table,
    )}\` WHERE 1=1 AND \`${dateName}\` BETWEEN @start AND @end`

    const options = {
      query: query,
      params: { start, end },
      types: this.buildTypes(['start', 'end']),
      location: LOCATION,
    }

    try {
      await this.bigquery.createQueryJob(options as any)
      this.logger.log(`Bulk deleted between ${start} and ${end} from ${table}.`)
      return true
    } catch (error) {
      this.logger.error('Error bulk deleting rows from BigQuery:', error)
      return false
    }
  }

  buildTypes(fields: string[]) {
    return Object.fromEntries(
      fields.map((field) => [field, this.getFieldType(field)]),
    )
  }

  async appendRows(
    rowsToUpdateOrInsert: Record<string, any>[],
    { dataset = this.datasetId, table }: { dataset?: string; table: string },
    queryFilter?: string,
  ) {
    try {
      if (!rowsToUpdateOrInsert || rowsToUpdateOrInsert.length === 0) {
        this.logger.warn('No rows to append. Skipping operation.')
        return true
      }

      const fields = Object.keys(rowsToUpdateOrInsert[0])
      const insertFields = fields.join(', ')

      const metrics = rowsToUpdateOrInsert

      const query = `
        INSERT INTO \`${this.constructDestinationTablePath(
          dataset,
          table,
        )}\` (${insertFields})
        SELECT ${insertFields}
        FROM UNNEST(@metrics) AS source
        WHERE NOT EXISTS (
          SELECT 1
          FROM \`${this.constructDestinationTablePath(
            dataset,
            table,
          )}\` AS target
          ${
            queryFilter
              ? queryFilter
              : 'WHERE target.cloudId = source.cloudId AND target.datetime = source.datetime'
          }
        )
      `
      const options = {
        query: query,
        params: { metrics },
        types: { metrics: [this.buildTypes(fields)] },
        location: LOCATION,
      }

      await this.bigquery.createQueryJob(options as any)
      this.logger.log(
        `Appended ${
          rowsToUpdateOrInsert.length
        } rows to ${this.constructDestinationTablePath(
          dataset,
          table,
        )} successfully using filter ${queryFilter ? queryFilter : 'default'}`,
      )
      return true
    } catch (error) {
      this.logger.error('Error appending rows to BigQuery:', error)
      return false
    }
  }

  async getMetrics(
    cloudId: string,
    type: string,
    forecastStartDate: string,
    forecastDays: number,
  ) {
    const table = this.constructForecastTablePath(type)

    const limit = forecastDays || DEFAULT_NUMBER_FORECAST_POINTS_DAILY

    const query = `
    SELECT *
    FROM \`${table}\`
    WHERE cloud_id = @cloudId
    AND forecast_timestamp > @forecastStartDate
    LIMIT ${limit}
    `

    const options = {
      query: query,
      params: { cloudId, forecastStartDate },
    }

    try {
      const [rows] = await this.bigquery.query(options)
      return rows
    } catch (error) {
      this.logger.error(`Error querying BigQuery: ${error.message}`)
      throw new Error('Failed to fetch data from BigQuery')
    }
  }

  private constructForecastTablePath(type: string): string {
    // IMPORTANT NOTE: Please be careful because the parameter has a dot at the end.
    switch (type) {
      case ThresholdResourceEnum.UNDERUTILIZED_ECS_CPU_UTILIZATION:
        type = 'ECS_CPU_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_ECS_MEMORY_UTILIZATION:
        type = 'ECS_MEMORY_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_CPU_UTILIZATION:
        type = 'REDSHIFT_CPU_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_PERCENTAGE_DISK_SPACE_USED:
        type = 'REDSHIFT_PERCENTAGE_DISK_SPACE_USED'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_REDSHIFT_IO_THROUGHPUT_UTILIZATION:
        type = 'REDSHIFT_IO_THROUGHPUT_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_CPU_UTILIZATION:
        type = 'K8S_NODE_CPU_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_K8S_NODE_MEMORY_UTILIZATION:
        type = 'K8S_NODE_MEMORY_UTILIZATION'
        break
      case ThresholdResourceEnum.S3_TOTAL_REQUEST:
        type = 'BLOB_STORAGE_TOTAL_REQUEST'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_CPU_UTILIZATION:
        type = 'ELASTICACHE_CPU_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_MEMORY_UTILIZATION:
        type = 'ELASTICACHE_MEMORY_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_ELASTICACHE_NETWORK_TRAFFIC:
        type = 'ELASTICACHE_NETWORK_TRAFFIC'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_OPENSEARCH_CPU_UTILIZATION:
        type = 'OPENSEARCH_CPU_UTILIZATION'
        break
      case ThresholdResourceEnum.UNDERUTILIZED_OPENSEARCH_MEMORY_UTILIZATION:
        type = 'OPENSEARCH_MEMORY_UTILIZATION'
        break
      default:
        break
    }
    return (
      `${this.projectId}.${this.forecastDatasetId}.` +
      type.toLowerCase() +
      '_pred'
    )
  }

  private getFieldType = (field: string): string => {
    switch (field) {
      case 'compute_cpu_utilization':
      case 'compute_memory_utilization':
      case 'rds_cpu_utilization':
      case 'rds_memory_utilization':
      case 'rds_network_receive':
      case 'rds_network_transmit':
      case 'rds_read_iops':
      case 'rds_iops_utilization':
      case 'rds_write_iops':
      case 'ecs_cpu_utilization':
      case 'ecs_memory_utilization':
      case 'nat_gateway_active_connection_count':
      case 'nat_gateway_network_traffic':
      case 'redshift_cpu_utilization':
      case 'redshift_percentage_disk_space_used':
      case 'redshift_io_throughput_utilization':
      case 'k8s_node_cpu_utilization':
      case 'k8s_node_memory_utilization':
      case 'blob_storage_total_request':
      case 'elasticache_cpu_utilization':
      case 'elasticache_memory_utilization':
      case 'elasticache_network_traffic':
      case 'amount':
      case 'amountInUsd':
      case 'usageQuantity':
      case 'onDemandCost':
      case 'credit':
      case 'actualCostInUsd':
      case 'averageInUsd':
      case 'standardDeviation':
      case 'lowerControlLimit':
      case 'upperControlLimit':
      case 'potentialSaving':
      case 'computeCost':
      case 'networkCost':
      case 'paasCost':
      case 'restCost':
      case 'storageCost':
      case 'onDemandCostInUsd':
      case 'tax':
      case 'opensearch_cpu_utilization':
      case 'opensearch_memory_utilization':
        return 'FLOAT64'

      case 'rds_database_connections':
      case 'compute_network':
      case 'orgId':
      case 'integrationId':
      case 'productId':
      case 'sampleSize':
        return 'INT64'

      case 'datetime':
      case 'startDate':
      case 'endDate':
      case 'date':
      case 'createdAt':
      case 'updatedAt':
      case 'start':
      case 'end':
        return 'TIMESTAMP'

      case 'cloudId':
      case 'currencyUnit':
      case 'usageUnit':
      case 'provider':
      case 'health':
        return 'STRING'

      case 'isSavingsApplied':
      case 'isAnomaly':
        return 'BOOL'

      default:
        return 'STRING'
    }
  }

  async getCostDaily(
    orgId: number,
    granularity: AnomalyGranularityEnum,
    type: CostTypeEnum,
    productId?: number,
  ) {
    let tableName = ''
    switch (type) {
      case CostTypeEnum.TENANT: {
        if (granularity === AnomalyGranularityEnum.WEEKLY) {
          tableName = 'cost_daily_by_tenant_anomalies_7days'
        } else if (granularity === AnomalyGranularityEnum.MONTHLY) {
          tableName = 'cost_daily_by_tenant_anomalies_30days'
        }
        break
      }
      case CostTypeEnum.PRODUCT: {
        if (granularity === AnomalyGranularityEnum.WEEKLY) {
          tableName = 'cost_daily_by_product_anomalies_7days'
        } else if (granularity === AnomalyGranularityEnum.MONTHLY) {
          tableName = 'cost_daily_by_product_anomalies_30days'
        }
        break
      }
      default:
        break
    }

    const foreCastDataset = this.forecastDatasetId

    const table = this.constructDestinationTablePath(foreCastDataset, tableName)

    const productQuery =
      productId !== undefined && type === CostTypeEnum.PRODUCT
        ? 'AND productId = @productId'
        : ''

    const query = `SELECT actualCostInUsd, averageInUsd, date, upper_bound, lower_bound, is_anomaly
    FROM \`${table}\`
    WHERE orgId = @orgId
    ${productQuery}
    ORDER BY date asc`

    const options = {
      query: query,
      params: { orgId, productId },
    }

    try {
      const [rows] = await this.bigquery.query(options)

      return rows
    } catch (error) {
      this.logger.error(`Error querying BigQuery: ${error.message}`)
      throw new Error('Failed to fetch data from BigQuery')
    }
  }
}
