import { Injectable, Logger } from '@nestjs/common'
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq'
import amqplib from 'amqplib'
import { QueueResponseMessageInterface } from './dto/queue-response-message.interface'
import { IEventPublish } from '../../common/interfaces/event.interface'

@Injectable()
export class QueueService {
  constructor(private readonly amqpConnection: AmqpConnection) {}

  private readonly SERVICE_NAME = QueueService.name
  private readonly logger = new Logger(this.SERVICE_NAME)

  public async publish(
    exchange: string,
    routingKey: string,
    message: QueueResponseMessageInterface,
    options?: amqplib.Options.Publish,
  ) {
    this.logger.log(
      `PUBLISH INFO:`,
      exchange,
      routingKey,
      JSON.stringify(message),
    )
    await this.amqpConnection.publish(exchange, routingKey, message, options)
  }

  /**
   * It publishes an event to the RabbitMQ server
   * @param {IEventPublish} eventPublish - IEventPublish
   */
  publishEvent(eventPublish: IEventPublish) {
    const { exchange, routingKey, message, options } = eventPublish
    try {
      this.amqpConnection.publish(exchange, routingKey, message, options)
    } catch (error) {
      this.logger.error(error)
    }
    this.logger.log(message, this.publishEvent.name)
  }
}
