import { Plugin } from '@nestjs/apollo'
import {
  ApolloServerPlugin,
  GraphQLRequestListener,
} from 'apollo-server-plugin-base'
import { GraphQLRequestContext } from 'apollo-server-core'
import { Logger } from '@nestjs/common'
import { LOG_STATE } from '@common/logger/logger.config'

@Plugin()
export class LoggingPlugin implements ApolloServerPlugin {
  async requestDidStart(
    requestContext: GraphQLRequestContext,
  ): Promise<GraphQLRequestListener> {
    if (
      requestContext.request.operationName === 'IntrospectionQuery' &&
      requestContext.request.http.method === 'POST'
    )
      return

    return {
      async willSendResponse() {
        const response = {
          response: requestContext.response.data,
          errors: requestContext.response.errors,
          state: LOG_STATE.RESPONSE_DATA,
        }
        logger.log(response)
      },
    }
  }
}

const logger = new Logger(LoggingPlugin.name)
