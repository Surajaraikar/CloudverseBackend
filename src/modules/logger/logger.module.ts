import { Module } from '@nestjs/common'
import { LoggerModule as LoggerPinoModule } from 'nestjs-pino'

import LoggerPinoUtils, {
  LOGGER_LEVEL,
  REDACTED_DATA,
} from '@common/logger/logger.config'

import { LoggerService } from './logger.service'

@Module({
  providers: [LoggerService],
  exports: [LoggerService],
  imports: [
    LoggerPinoModule.forRoot({
      pinoHttp: {
        level: 'debug',
        redact: REDACTED_DATA,
        customLevels: LOGGER_LEVEL,
        formatters: {
          level: (label) => {
            return { level: label }
          },
        },
        serializers: LoggerPinoUtils.serializers(),
        nestedKey: 'payload',
      },
    }),
  ],
})
export class LoggerModule {}
