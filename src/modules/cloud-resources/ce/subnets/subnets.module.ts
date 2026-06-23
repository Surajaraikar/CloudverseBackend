import { Module } from '@nestjs/common'
import { SubnetsService } from './subnets.service'
import { SubnetsResolver } from './subnets.resolver'
import { AwsCeSubnetService } from './aws/aws.service'
import { GcpCeSubnetService } from './gcp/gcp.service'
import { AzureCeSubnetService } from './azure/azure.service'
import { HuaweiCeSubnetService } from './huawei/huawei.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    SubnetsResolver,
    SubnetsService,
    AwsCeSubnetService,
    GcpCeSubnetService,
    AzureCeSubnetService,
    HuaweiCeSubnetService,
  ],
  exports: [SubnetsService],
})
export class SubnetsModule {}
