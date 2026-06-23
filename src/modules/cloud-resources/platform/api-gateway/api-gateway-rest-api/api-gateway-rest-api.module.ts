import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ApiGatewayRestApiService } from './api-gateway-rest-api.service'
import { AwsApiGatewayRestApiService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [ApiGatewayRestApiService, AwsApiGatewayRestApiService],
  exports: [ApiGatewayRestApiService],
})
export class ApiGatewayRestApiModule {}
