import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { KmsAliasService } from './kms-alias.service'
import { AwsKmsAliasService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [KmsAliasService, AwsKmsAliasService],
  exports: [KmsAliasService],
})
export class KmsAliasModule {}
