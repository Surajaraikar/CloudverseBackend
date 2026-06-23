import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsElementalMediaLiveChannelService } from './aws/aws.elemental-medialive-channel.service'
import { ElementalMediaLiveChannelService } from './elemental-medialive-channel.service'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsElementalMediaLiveChannelService,
    ElementalMediaLiveChannelService,
  ],
  exports: [ElementalMediaLiveChannelService],
})
export class ElementalMediaLiveChannelModule {}
