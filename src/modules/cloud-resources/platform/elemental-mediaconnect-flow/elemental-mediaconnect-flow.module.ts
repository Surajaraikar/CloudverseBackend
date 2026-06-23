import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ElementalMediaConnectFlowService } from './elemental-mediaconnect-flow.service'
import { AwsElementalMediaConnectFlowService } from './aws/aws.elemental-mediaconnect-flow.service'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsElementalMediaConnectFlowService,
    ElementalMediaConnectFlowService,
  ],
  exports: [ElementalMediaConnectFlowService],
})
export class ElementalMediaConnectFlowModule {}
