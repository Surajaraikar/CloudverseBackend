import { Module } from '@nestjs/common'
import { HuaweiRdsService } from './huawei/huawei.service'
import { RdsService } from './rds.service'
import { AwsRdsClusterService } from './aws/aws.service'
import { TccRdsClusterService } from './tcc/tcc.service'
import { AlcRdsClusterService } from './alc/alc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    RdsService,
    HuaweiRdsService,
    AwsRdsClusterService,
    TccRdsClusterService,
    AlcRdsClusterService,
  ],
  exports: [RdsService],
})
export class RdsModule {}
