import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { MqBrokerService } from './mq-broker.service'
import { AwsMQBrokerService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [MqBrokerService, AwsMQBrokerService],
  exports: [MqBrokerService],
})
export class MqBrokerModule {}
