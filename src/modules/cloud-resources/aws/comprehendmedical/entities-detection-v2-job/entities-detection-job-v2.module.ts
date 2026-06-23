import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { ComprehendMedicalEntitiesDetectionV2JobService } from './entities-detection-job-v2.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    ComprehendMedicalEntitiesDetectionV2JobService,
  ],
  exports: [ComprehendMedicalEntitiesDetectionV2JobService],
})
export class ComprehendMedicalEntitiesDetectionV2JobModule {}
