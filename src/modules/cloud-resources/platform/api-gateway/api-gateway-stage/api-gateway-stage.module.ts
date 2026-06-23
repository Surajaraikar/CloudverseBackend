import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ApiGatewayStageService } from './api-gateway-stage.service'
import { AwsApiGatewayStageService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [ApiGatewayStageService, AwsApiGatewayStageService],
  exports: [ApiGatewayStageService],
})
export class ApiGatewayStageModule {}
