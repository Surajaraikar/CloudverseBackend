import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ApiGatewayAccountService } from './api-gateway-account.service'
import { AwsApiGatewayAccountService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [ApiGatewayAccountService, AwsApiGatewayAccountService],
  exports: [ApiGatewayAccountService],
})
export class ApiGatewayAccountModule {}
