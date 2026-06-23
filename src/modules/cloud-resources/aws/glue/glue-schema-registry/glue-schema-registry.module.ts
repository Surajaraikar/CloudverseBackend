import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { GlueSchemaRegistryService } from './glue-schema-registry.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, GlueSchemaRegistryService],
  exports: [GlueSchemaRegistryService],
})
export class GlueSchemaRegistryModule {}
