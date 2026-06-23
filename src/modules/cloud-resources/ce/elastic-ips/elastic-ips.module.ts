import { AzureCeElasticIpService } from './azure/azure.service'
import { DoCeElasticIpService } from './do/do.service'
import { Module } from '@nestjs/common'
import { ElasticIpsService } from './elastic-ips.service'
import { GcpCeElasticIpsService } from './gcp/gcp.service'
import { AwsCeElasticIpService } from './aws/aws.service'
import { AlcCeElasticIpService } from './alc/alc.service'
import { HuaweiCeElasticIpsService } from './huawei/huawei.service'
import { TccCeElasticIpsService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    ElasticIpsService,
    GcpCeElasticIpsService,
    AwsCeElasticIpService,
    DoCeElasticIpService,
    AzureCeElasticIpService,
    AlcCeElasticIpService,
    HuaweiCeElasticIpsService,
    TccCeElasticIpsService,
  ],
  exports: [ElasticIpsService],
})
export class ElasticIpsModule {}
