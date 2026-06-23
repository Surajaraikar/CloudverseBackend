import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { GlueJobService } from './glue-job.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, GlueJobService],
  exports: [GlueJobService],
})
export class GlueJobModule {}
