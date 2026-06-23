import { Module } from '@nestjs/common'
import { BigQueryService } from './providers/bigquery/bigquery.service'
import { DataWarehouseService } from './data-warehouse.service'
@Module({
  providers: [BigQueryService, DataWarehouseService],
  exports: [BigQueryService, DataWarehouseService],
})
export class DataWarehouseModule {}
