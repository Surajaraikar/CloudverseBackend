import { Module } from '@nestjs/common'
import { TaggingService } from './tagging.service'
import { AwsTaggingService } from './aws/aws.service'
import { CloudAuthModule } from '../../cloud-auth/cloud-auth.module'
import { SecurityModule } from '../../security/security.module'

@Module({
  imports: [CloudAuthModule, SecurityModule],
  providers: [TaggingService, AwsTaggingService],
  exports: [TaggingService],
})
export class TaggingModule {}
