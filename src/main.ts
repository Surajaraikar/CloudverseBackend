// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
BigInt.prototype.toJSON = function () {
  const int = Number.parseInt(this.toString())
  return int ?? this.toString()
}
import { Logger, ValidationPipe } from '@nestjs/common'
import { NestFactory, HttpAdapterHost } from '@nestjs/core'
import { LoggerErrorInterceptor } from 'nestjs-pino'

import { LoggerService } from '@modules/logger/logger.service'
import { LoggingInterceptor } from '@common/interceptors/logging.interceptor'
import { CurrentUserInterceptor } from '@common/interceptors/current-user.interceptor'
import { GqlGlobalExceptionsFilter } from '@common/filters/graphql-global-exception.filter'
import { AppModule } from './app.module'
import * as bodyParser from 'body-parser'
import { ENV_DEPLOY } from '@common/enums/utils.enum'

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // bufferLogs: true,
    bodyParser: true,
  })

  app.use(bodyParser.json({ limit: '50mb' }))
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }))

  // enable colorized logs on local environment
  if (process.env.ENV_DEPLOY !== ENV_DEPLOY.LOCAL) {
    app.useLogger(app.get(LoggerService))
  }

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  )

  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new CurrentUserInterceptor(),
    new LoggerErrorInterceptor(),
  )

  const adapterHost = app.get(HttpAdapterHost)
  app.useGlobalFilters(new GqlGlobalExceptionsFilter(adapterHost))

  process.on('unhandledRejection', (e) => {
    Logger.error(e)
  })

  process.on('uncaughtException', (e) => {
    Logger.error(e)
  })

  await app.listen(Number.parseInt(process.env.APP_PORT), () => {
    Logger.log(`Server is running at port ${process.env.APP_PORT}`)
  })
}

void bootstrap().catch((error: Error) => {
  Logger.debug(error.stack)
})
