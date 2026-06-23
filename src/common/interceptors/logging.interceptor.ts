import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common'
import { Observable, tap } from 'rxjs'
import { GqlExecutionContext } from '@nestjs/graphql'
import { LOG_STATE } from '@common/logger/logger.config'

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = GqlExecutionContext.create(context)
    const methodKey = ctx.getHandler().name
    const className = ctx.getClass().name
    const now = Date.now()
    Logger.log(LOG_STATE.START + ' - ' + className + ' - ' + methodKey)
    return next.handle().pipe(
      tap((value) => {
        Logger.log(
          LOG_STATE.END +
            ' - ' +
            className +
            ' - ' +
            methodKey +
            ' - ' +
            `+${Date.now() - now}ms`,
        )
      }),
    )
  }
}
