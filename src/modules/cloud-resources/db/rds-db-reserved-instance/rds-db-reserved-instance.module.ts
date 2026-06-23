import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsRdsDBReservedInstanceService } from './aws/aws.service'
import { RdsDbReservedInstanceService } from './rds-db-reserved-instance.service'

@Module({
  imports: [SecurityModule],
  providers: [RdsDbReservedInstanceService, AwsRdsDBReservedInstanceService],
  exports: [RdsDbReservedInstanceService],
})
export class RdsDbReservedInstanceModule {}
