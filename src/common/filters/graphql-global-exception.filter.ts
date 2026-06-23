import { GlobalException } from '@common/exceptions/global-exception'
import { ArgumentsHost, Catch, Logger } from '@nestjs/common'
import { HttpAdapterHost } from '@nestjs/core'
import { GqlArgumentsHost, GqlExceptionFilter } from '@nestjs/graphql'
import HttpUtils, { IRequestID } from '@utils/http.utils'

@Catch()
export class GqlGlobalExceptionsFilter implements GqlExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: any, host: ArgumentsHost): void {
    /* To prevent the filter from being applied to GraphQL requests. */
    const contextType = host.getType<'contextType'>()
    if (contextType.toString() === 'graphql') {
      return this.handleGraphql(exception, host)
    }

    return this.handleRestful(exception, host)
  }

  handleGraphql = (exception, host) => {
    const gqlHost: GqlArgumentsHost = GqlArgumentsHost.create(host)
    const message = this.getMessage(exception)

    const request = gqlHost.getContext().req || {}
    const requestId = request.headers
      ? HttpUtils.getRequestId(request.headers as IRequestID)
      : ''
    const responseData = {
      statusCode: exception.statusCode || exception.status,
      message: message,
      error: exception.name,
      requestId,
    }

    Logger.error(
      `RequestId: ${requestId} - HttpStatus: ${responseData.statusCode}`,
      exception.stack,
    )

    throw new GlobalException(responseData.message, responseData.statusCode)
  }

  handleRestful = (exception, host) => {
    const { httpAdapter } = this.httpAdapterHost
    const ctx = host.switchToHttp()
    const statusCode = exception.statusCode || exception.status
    const message = this.getMessage(exception)
    const request = ctx.getRequest() || {}
    const requestId = request.headers
      ? HttpUtils.getRequestId(request.headers as IRequestID)
      : ''
    Logger.error(
      `RequestId ${requestId} - HttpStatus ${statusCode}`,
      exception.stack,
    )
    const responseBody = {
      message,
      statusCode,
      requestId,
      timestamp: new Date().toISOString(),
    }

    httpAdapter.reply(ctx.getResponse(), responseBody, statusCode)
  }

  getMessage(exception: any): any {
    // temporarily handle exception from Prisma
    if (exception?.message.indexOf('prisma') > -1) {
      const arrExp = exception.message.split('\n')
      return arrExp[arrExp.length - 1]
    } else {
      return (
        exception?.response?.message ||
        exception?.response?.error ||
        exception.message ||
        exception.response
      )
    }
  }
}
