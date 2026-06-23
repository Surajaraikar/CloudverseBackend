import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsMediapackageChannelService } from './aws/aws.service'
import { ElementalMediapackageChannelService } from './elemental-mediapackage-channel.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ElementalMediapackageChannelService,
    AwsMediapackageChannelService,
  ],
  exports: [ElementalMediapackageChannelService],
})
export class ElementalMediapackageChannelModule {}
