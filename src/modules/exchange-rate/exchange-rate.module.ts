import { Module } from '@nestjs/common'
import { ExchangeRateController } from './exchange-rate.controller'
import { ExchangeRateService } from './exchange-rate.service'
import { BigQueryService } from '@modules/data-warehouse/providers/bigquery/bigquery.service'
@Module({
  imports: [],
  controllers: [ExchangeRateController],
  providers: [ExchangeRateService, BigQueryService],
})
export class ExchangeRateModule {}
