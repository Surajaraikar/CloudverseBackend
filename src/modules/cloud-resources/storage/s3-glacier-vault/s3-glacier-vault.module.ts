import { Module } from '@nestjs/common'
import { S3GlacierVaultService } from './s3-glacier-vault.service'
import { S3GlacierVaultResolver } from './s3-glacier-vault.resolver'
import { AwsStorageGlacierVaultService } from './aws/aws.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    S3GlacierVaultResolver,
    S3GlacierVaultService,
    AwsStorageGlacierVaultService,
  ],
  exports: [S3GlacierVaultService],
})
export class S3GlacierVaultModule {}
