import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: any, host: ArgumentsHost): void {
    // In certain situations `httpAdapter` might not be available in the
    // constructor method, thus we should resolve it here.
    const { httpAdapter } = this.httpAdapterHost

    const ctx = host.switchToHttp()
    const request = ctx.getRequest()

    const httpStatus = this.getStatus(exception)

    if (httpStatus.toString().startsWith('5'))
      Logger.error(`EXCEPTION =>> ${exception.stack}`)

    const responseBody = {
      status: 'failed',
      statusCode: httpStatus,
      method: request.method,
      timestamp: new Date().toISOString(),
      path: httpAdapter.getRequestUrl(request),
      message:
        (typeof exception['getResponse'] === 'function' &&
          exception.getResponse().message) ||
        exception.message,
    }

    Logger.error(`${JSON.stringify(responseBody)}`)

    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus)
  }

  getStatus(exception: any): number {
    if (exception instanceof HttpException) return exception.getStatus()
    return HttpStatus.INTERNAL_SERVER_ERROR
  }
}
