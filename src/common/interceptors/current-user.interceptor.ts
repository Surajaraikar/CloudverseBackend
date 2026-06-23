import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
  UnauthorizedException,
} from '@nestjs/common'
import { Observable } from 'rxjs'
import { GqlExecutionContext } from '@nestjs/graphql'
import { isRabbitContext } from '@golevelup/nestjs-rabbitmq'

import { HttpUtils, TokenUtil } from '../../utils'
import { ErrorMessage } from '../constants/error-message.constant'

@Injectable()
export class CurrentUserInterceptor implements NestInterceptor {
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const ctx = GqlExecutionContext.create(context)
    const { req } = ctx.getContext()

    // Skip RabbitMQ and api health check
    if (isRabbitContext(context) || req?.url === '/health-check') {
      return next.handle()
    }
    const headers = req?.headers
    const userCallback = headers?.['x-user-id']
    const apiKey = headers?.['api-key']

    if (apiKey || userCallback === process.env.USER_CALLBACK)
      return next.handle()

    const decoded = this.getTokenData(headers)

    if (decoded) {
      req.decoded = decoded
      return next.handle()
    }

    req.user = await this.getCurrentUser(req.headers)
    return next.handle()
  }

  getTokenData(headers: any): string {
    const accessToken = headers.authorization
    const type = accessToken?.split(' ')[0]
    const token = accessToken?.split(' ')[1]
    let decoded = null
    if (token) {
      switch (type) {
        case 'Token': {
          try {
            decoded = TokenUtil.decryptTokenAes(token)
          } catch {
            throw new UnauthorizedException()
          }
        }
      }
    }
    return decoded
  }

  async getCurrentUser(headers: any): Promise<{
    id: number
    email: string
    orgId: number
    orgName: string
    accessToken: string
  }> {
    const accessToken = headers.authorization
    const orgId = Number(headers['x-org-id']) || undefined
    const email = headers['x-user-email']
    const userId = Number(headers['x-user-id']) || undefined

    if (!accessToken || !orgId || !email || !userId)
      throw new UnauthorizedException(ErrorMessage.UNAUTHORIZED)

    try {
      const data = {
        query: `query Organizations{
          organizations {
            id
            name
          }
        }`,
        variables: {},
      }

      const response = await HttpUtils.postJson(
        process.env.CMP_ENDPOINT_GET_CURRENT_USER,
        data,
        {
          Authorization: accessToken,
          ...HttpUtils.remakeTxHeader(headers),
        },
      )

      const {
        data: { organizations },
      } = response

      if (
        !this.checkUserInOrg(
          orgId,
          organizations.map((i) => i.id),
        )
      )
        throw new BadRequestException(
          ErrorMessage.USER_DOES_NOT_EXISTS_IN_THE_ORG,
        )

      return {
        id: userId,
        email,
        orgId,
        orgName: organizations.find((i) => i.id === orgId)?.name || '',
        accessToken,
      }
    } catch (e) {
      if (e?.response?.status === HttpStatus.UNAUTHORIZED)
        throw new UnauthorizedException(ErrorMessage.UNAUTHORIZED)
      throw new BadRequestException(
        e,
        ErrorMessage.USER_DOES_NOT_EXISTS_IN_THE_ORG,
      )
    }
  }

  checkUserInOrg(orgId: number, orgIds: number[]) {
    return orgIds.includes(orgId)
  }
}
