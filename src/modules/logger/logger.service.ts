import { ConfigService } from '@nestjs/config'
import { Inject, Injectable } from '@nestjs/common'
import { Params, Logger, PinoLogger, PARAMS_PROVIDER_TOKEN } from 'nestjs-pino'

import { StringUtils } from '@utils'
import SlackUtils from '@utils/slack.utils'
import { LoggerConfig } from '@configs/configuration'
import { redactedSensitiveData } from '@common/logger/logger.config'

@Injectable()
export class LoggerService extends Logger {
  constructor(
    logger: PinoLogger,
    @Inject(PARAMS_PROVIDER_TOKEN) params: Params,
    private readonly configService: ConfigService,
  ) {
    super(logger, params)
  }

  error(message: any, ...optionalParams: any[]): void {
    const uuid = StringUtils.makeUuid()
    const log: any = {
      error_uuid: uuid,
      message: message,
    }

    super.error(log, ...optionalParams)
    //this.sendNotification(log, ...optionalParams)
  }

  private sendNotification(log: any, ...optionalParams: any[]): void {
    const notification = {
      stack: optionalParams ? optionalParams.join('\n') : '',
      ...log,
    }
    if (this.configService.get<LoggerConfig>('logger').SLACK_WEBHOOK) {
      this.sendSlack(notification)
    }
  }

  private sendSlack(params) {
    params = redactedSensitiveData(params)
    const { message, error_uuid } = params
    const loggerConfig = this.configService.get<LoggerConfig>('logger')
    const url = loggerConfig.SLACK_WEBHOOK
    const serviceName = loggerConfig.SERVICE_NAME
    const payload: any = {
      blocks: [],
    }
    payload.text =
      typeof message === 'string' ? message : JSON.stringify(message)

    const arrJson = []
    arrJson.push('{')
    const keys = Object.keys(params)
    keys.forEach((key, idx) => {
      if (keys.length === idx + 1) {
        arrJson.push(`  "${key}": "${params[key]}"`)
      } else {
        arrJson.push(`  "${key}": "${params[key]}",`)
      }
    })
    arrJson.push('}')

    payload.blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `\`\`\`[${serviceName}] ${
          payload.text
        } \nError: ${error_uuid}\n=================================================\n${arrJson.join(
          '\n',
        )}
        \`\`\``,
      },
    })

    const date = new Date()
    payload.blocks.push({
      type: 'context',
      elements: [
        {
          type: 'mrkdwn',
          text: `<!date^${Math.floor(
            date.getTime() / 1000,
          )}^Posted {date_pretty} at {time_secs}|Posted ${date.toString()}>`,
        },
      ],
    })

    SlackUtils.sendMessage(url, payload)
  }
}
