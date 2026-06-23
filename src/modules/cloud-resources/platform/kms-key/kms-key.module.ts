import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { KmsKeyService } from './kms-key.service'
import { AwsKmsKeyService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [KmsKeyService, AwsKmsKeyService],
  exports: [KmsKeyService],
})
export class KmsKeyModule {}
