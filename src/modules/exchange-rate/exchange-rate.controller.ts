import {
  Controller,
  HttpCode,
  HttpStatus,
  Logger,
  Post,
  UseGuards,
  Body,
} from '@nestjs/common'
import { ExchangeRateService } from './exchange-rate.service'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { SyncExchangeDto } from './dto/syncExchangeDto'

@Controller('exchange-rates')
export class ExchangeRateController {
  constructor(private readonly exchangeRateService: ExchangeRateService) {}

  private logger = new Logger(ExchangeRateController.name)

  @UseGuards(ExternalAuthGuard)
  @Post('sync')
  @HttpCode(HttpStatus.OK)
  async syncExchange(@Body() body?: SyncExchangeDto) {
    try {
      const hasStart = body?.start instanceof Date
      const hasEnd = body?.end instanceof Date
      if (hasStart && hasEnd) {
        await this.exchangeRateService.syncDateRange(body.start, body.end)
      } else {
        await this.exchangeRateService.syncLatest()
      }
    } catch (error) {
      this.logger.error(
        `[System] [ERROR] Sync Exchange Rate: ${error.message} stack: ${error.stack}`,
      )
      return { message: '❌ Something went wrong', error }
    }
  }
}
