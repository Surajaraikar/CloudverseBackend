import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ElementalMediaTailorPlaybackConfigurationService } from './elemental-mediatailor-playback-configuration.service'
import { AwsPlatformElementalMediaTailorPlaybackConfigurationService } from './aws/aws.elemental-mediatailor-playback-configuration.service'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsPlatformElementalMediaTailorPlaybackConfigurationService,
    ElementalMediaTailorPlaybackConfigurationService,
  ],
  exports: [ElementalMediaTailorPlaybackConfigurationService],
})
export class ElementalMediaTailorPlaybackConfigurationModule {}
