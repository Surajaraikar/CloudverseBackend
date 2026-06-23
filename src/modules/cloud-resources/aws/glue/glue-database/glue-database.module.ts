import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { GlueDatabaseService } from './glue-database.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, GlueDatabaseService],
  exports: [GlueDatabaseService],
})
export class GlueDatabaseModule {}
