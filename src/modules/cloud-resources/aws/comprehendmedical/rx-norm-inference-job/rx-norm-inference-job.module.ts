import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { ComprehendMedicalRxNormInferenceJobService } from './rx-norm-inference-job.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, ComprehendMedicalRxNormInferenceJobService],
  exports: [ComprehendMedicalRxNormInferenceJobService],
})
export class ComprehendMedicalRxNormInferenceJobModule {}
