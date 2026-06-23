import { DynamicModule, Module } from '@nestjs/common'
import { QueueService } from './queue.service'
import { QueueController } from './queue.controller'
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq'

export const rabbitMqModule: DynamicModule = RabbitMQModule.forRoot(
  RabbitMQModule,
  {
    uri: process.env.RABBITMQ_URL,
    exchanges: [
      {
        name: process.env.RABBITMQ_JOB_TRIGGER_EXCHANGE,
        type: 'direct',
        options: {
          durable: true,
        },
      },
      {
        name: process.env.RABBITMQ_ALARM_EXCHANGE || 'alarm-trigger-exchange-test',
        type: 'fanout',
        options: {
          durable: true,
        },
      },
      ...(process.env.RABBITMQ_ALARM_NOTIFICATION_EXCHANGE
        ? [
            {
              name: process.env.RABBITMQ_ALARM_NOTIFICATION_EXCHANGE,
              type: 'fanout',
              options: {
                durable: true,
              },
            },
          ]
        : []),
    ],
    connectionInitOptions: { wait: false },
    connectionManagerOptions: {
      connectionOptions: {
        keepAlive: true,
      },
    },
    channels:{
      jobTriggerChannel: {
        prefetchCount: 2,
        default: true,
      },
    }
  },
)

@Module({
  imports: [rabbitMqModule],
  controllers: [QueueController],
  providers: [QueueService],
  exports: [rabbitMqModule, QueueService],
})
export class QueueModule {}
