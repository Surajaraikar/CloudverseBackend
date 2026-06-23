import { Module } from '@nestjs/common'
import { NatGatewayService } from './nat-gateway.service'
import { AwsCeNatGatewayService } from './aws/aws.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [NatGatewayService, AwsCeNatGatewayService],
  exports: [NatGatewayService],
})
export class NatGatewayModule {}
