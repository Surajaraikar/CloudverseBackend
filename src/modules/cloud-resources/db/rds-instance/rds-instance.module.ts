import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { AlcRdsInstanceService } from './alc/alc.service'
import { AwsRdsInstanceService } from './aws/aws.service'
import { GcpRdsInstanceService } from './gcp/gcp.service'
import { RdsInstanceResolver } from './rds-instance.resolver'
import { RdsInstanceService } from './rds-instance.service'
import { TccRdsInstanceService } from './tcc/tcc.service'

@Module({
  imports: [SecurityModule],
  providers: [
    RdsInstanceResolver,
    RdsInstanceService,
    AwsRdsInstanceService,
    AlcRdsInstanceService,
    TccRdsInstanceService,
    GcpRdsInstanceService,
  ],
  exports: [RdsInstanceService],
})
export class RdsInstanceModule {}
