import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { GcpPubSubService } from './gcp/gcp.service'
import { PubSubService } from './pubsub.service'

@Module({
  imports: [SecurityModule],
  providers: [PubSubService, GcpPubSubService],
  exports: [PubSubService],
})
export class PubSubModule {}
