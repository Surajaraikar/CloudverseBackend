import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { GlueSchemaService } from './glue-schema.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, GlueSchemaService],
  exports: [GlueSchemaService],
})
export class GlueSchemaModule {}
