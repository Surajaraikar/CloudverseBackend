import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ApiGatewayApiKeyService } from './api-gateway-api-key.service'
import { AwsApiGatewayApiKeyService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [ApiGatewayApiKeyService, AwsApiGatewayApiKeyService],
  exports: [ApiGatewayApiKeyService],
})
export class ApiGatewayApiKeyModule {}
