import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { ComprehendMedicalSNOMEDCTInferenceJobService } from './snomedct-inference-job.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    ComprehendMedicalSNOMEDCTInferenceJobService,
  ],
  exports: [ComprehendMedicalSNOMEDCTInferenceJobService],
})
export class ComprehendMedicalSNOMEDCTInferenceJobModule {}
