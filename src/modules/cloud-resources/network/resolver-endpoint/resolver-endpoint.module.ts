import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRoute53ResolverEndpointService } from './aws/aws.service'
import { ResolverEndpointService } from './resolver-endpoint.service'

@Module({
  imports: [SecurityModule],
  providers: [ResolverEndpointService, AwsRoute53ResolverEndpointService],
  exports: [ResolverEndpointService],
})
export class ResolverEndpointModule {}
