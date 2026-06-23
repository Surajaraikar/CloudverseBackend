import { Injectable } from '@nestjs/common'
import { BigQueryService } from './providers/bigquery/bigquery.service'

@Injectable()
export class DataWarehouseService {
  constructor(private dataWarehouse: BigQueryService) {}

  async appendRows(
    rows: Record<string, any>[],
    {
      dataset = process.env.BIGQUERY_DATASET_ID,
      table,
    }: { dataset?: string; table: string },
    queryFilter?: string,
  ): Promise<boolean> {
    return this.dataWarehouse.appendRows(rows, { dataset, table }, queryFilter)
  }

  async bulkInsertRows(
    rows: Record<string, any>[],
    {
      dataset = process.env.BIGQUERY_DATASET_ID,
      table,
    }: { dataset?: string; table: string },
  ): Promise<boolean> {
    return this.dataWarehouse.bulkInsertRows(rows, { dataset, table })
  }

  async bulkDeleteRows(
    deleteOptions: { dateName: string; start: Date; end: Date },
    {
      dataset = process.env.BIGQUERY_DATASET_ID,
      table,
    }: { dataset?: string; table: string },
  ): Promise<boolean> {
    return this.dataWarehouse.bulkDeleteRows(deleteOptions, {
      dataset,
      table,
    })
  }
}
