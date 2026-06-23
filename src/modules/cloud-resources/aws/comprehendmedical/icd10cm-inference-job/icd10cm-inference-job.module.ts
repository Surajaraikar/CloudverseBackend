import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { ComprehendMedicalICD10CMInferenceJobService } from './icd10cm-inference-job.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    ComprehendMedicalICD10CMInferenceJobService,
  ],
  exports: [ComprehendMedicalICD10CMInferenceJobService],
})
export class ComprehendMedicalICD10CMInferenceJobModule {}
