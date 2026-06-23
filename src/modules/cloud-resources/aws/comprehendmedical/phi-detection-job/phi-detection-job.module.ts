import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { ComprehendMedicalPHIDetectionJobService } from './phi-detection-job.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, ComprehendMedicalPHIDetectionJobService],
  exports: [ComprehendMedicalPHIDetectionJobService],
})
export class ComprehendMedicalPHIDetectionJobModule {}
