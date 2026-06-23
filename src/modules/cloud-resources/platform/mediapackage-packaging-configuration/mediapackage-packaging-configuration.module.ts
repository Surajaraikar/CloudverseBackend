import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { MediapackagePackagingConfigurationService } from './mediapackage-packaging-configuration.service'
import { AwsMediapackagePackagingConfigurationService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [
    MediapackagePackagingConfigurationService,
    AwsMediapackagePackagingConfigurationService,
  ],
  exports: [MediapackagePackagingConfigurationService],
})
export class MediapackagePackagingConfigurationModule {}
