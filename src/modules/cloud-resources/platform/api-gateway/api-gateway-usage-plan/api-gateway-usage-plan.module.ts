import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ApiGatewayUsagePlanService } from './api-gateway-usage-plan.service'
import { AwsApiGatewayUsagePlanService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [ApiGatewayUsagePlanService, AwsApiGatewayUsagePlanService],
  exports: [ApiGatewayUsagePlanService],
})
export class ApiGatewayUsagePlanModule {}
