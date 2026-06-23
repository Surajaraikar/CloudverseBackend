import { Module } from '@nestjs/common'
import { SQSQueueService } from '@modules/cloud-resources/aws/sqs/sqs-queue.service'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'

@Module({
  imports: [SecurityModule],
  providers: [SQSQueueService, ClientAccountService],
  exports: [SQSQueueService],
})
export class SQSModule {}
