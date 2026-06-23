import {
  BadRequestException,
  Body,
  Controller,
  Get,
  ParseIntPipe,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { memoryStorage } from 'multer'
import { Readable } from 'stream'
import DateUtil from '../../utils/date.util'
import { EventsService } from './events.service'

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  async getEvents(
    @Query('orgId', ParseIntPipe) orgId: number,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('eventName') eventName?: string,
    @Query('serviceName') serviceName?: string,
    @Query('provider') provider?: string,
    @Query('type') type?: string,
  ) {
    return this.eventsService.getEvents({
      orgId,
      fromDate: this.parseDate(from),
      toDate: this.parseDate(to),
      eventName,
      serviceName,
      provider,
      type,
    })
  }

  @Get('count-week')
  async getEventCountByWeek(
    @Query('orgId', ParseIntPipe) orgId: number,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('eventName') eventName?: string,
    @Query('serviceName') serviceName?: string,
    @Query('provider') provider?: string,
    @Query('type') type?: string,
  ) {
    const dateRange = this.resolveDateRange(from, to)
    return this.eventsService.getEventCountByWeek({
      orgId,
      fromDate: dateRange?.from,
      toDate: dateRange?.to,
      eventName,
      serviceName,
      provider,
      type,
    })
  }

  @Get('count-by-date')
  async getEventCountByDate(
    @Query('orgId', ParseIntPipe) orgId: number,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('eventName') eventName?: string,
    @Query('serviceName') serviceName?: string,
    @Query('provider') provider?: string,
    @Query('type') type?: string,
  ) {
    const dateRange = this.resolveDateRange(from, to)
    return this.eventsService.getEventCountByDate({
      orgId,
      fromDate: dateRange?.from,
      toDate: dateRange?.to,
      eventName,
      serviceName,
      provider,
      type,
    })
  }

  @Post('upload-csv')
  @UseGuards(ExternalAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
    }),
  )
  async uploadEventsCsv(
    @Query('orgId', ParseIntPipe) orgId: number,
    @UploadedFile() file?: { buffer?: Buffer },
  ) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('CSV file is required')
    }

    const stream = Readable.from(file.buffer)
    return this.eventsService.bulkUpsertEventsFromCsv(stream, orgId)
  }

  @Post('upload-csv-text')
  @UseGuards(ExternalAuthGuard)
  async uploadEventsCsvText(
    @Query('orgId', ParseIntPipe) orgId: number,
    @Body('csv') csv?: string,
  ) {
    if (!csv?.trim()) {
      throw new BadRequestException('csv is required')
    }
    return this.eventsService.bulkUpsertEventsFromCsvText(csv, orgId)
  }

  private parseDate(value?: string): Date | undefined {
    if (!value) return undefined
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? undefined : date
  }

  private resolveDateRange(from?: string, to?: string): {
    from: Date
    to: Date
  } {
    const fromDate = this.parseDate(from)
    const toDate = this.parseDate(to)

    if (fromDate || toDate) {
      return {
        from: fromDate ?? toDate,
        to: toDate ?? fromDate,
      }
    }

    const currentWeek = DateUtil.getCurrentWeekInfo()
    return {
      from: currentWeek.startDate,
      to: currentWeek.endDate,
    }
  }
}
