import { Module } from '@nestjs/common'
import { SNSModule } from '@modules/cloud-resources/aws/sns/sns.module'
import { ClientAccountModule } from '@modules/cloud-resources/aws/client-account/client-account.module'

@Module({
  imports: [SNSModule, ClientAccountModule],
  providers: [],
  exports: [],
})
export class AWSModule {}
