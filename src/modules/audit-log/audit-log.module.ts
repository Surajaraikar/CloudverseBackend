import { Module } from '@nestjs/common'
import { AuditLogService } from './audit-log.service'
import { ConfigService } from '@nestjs/config'
import { ClientProxyFactory, Transport } from '@nestjs/microservices'

const AuditProvider = {
  provide: 'AUDIT_LOG_SERVICE',
  useFactory: (configService: ConfigService) => {
    const messageQueueConfig = configService.get<any>('messageQueue')
    return ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: [messageQueueConfig.url],
        queue: messageQueueConfig.queue,
        queueOptions: {
          durable: false,
          noAck: false,
        },
      },
    })
  },
  inject: [ConfigService],
}

@Module({
  controllers: [],
  providers: [AuditLogService, AuditProvider],
  exports: [AuditLogService, AuditProvider],
})
export class AuditLogModule {}
