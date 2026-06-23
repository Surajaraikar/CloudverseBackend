import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ApiGatewayDomainNameService } from './api-gateway-domain-name.service'
import { AwsApiGatewayDomainNameService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [ApiGatewayDomainNameService, AwsApiGatewayDomainNameService],
  exports: [ApiGatewayDomainNameService],
})
export class ApiGatewayDomainNameModule {}
