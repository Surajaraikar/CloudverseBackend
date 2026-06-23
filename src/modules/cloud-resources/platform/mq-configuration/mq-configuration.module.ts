import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { MqConfigurationService } from './mq-configuration.service'
import { AwsMQConfigurationService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [MqConfigurationService, AwsMQConfigurationService],
  exports: [MqConfigurationService],
})
export class MqConfigurationModule {}
