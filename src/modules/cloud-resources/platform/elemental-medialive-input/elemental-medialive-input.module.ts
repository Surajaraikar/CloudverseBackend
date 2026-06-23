import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ElementalMediaLiveInputService } from './elemental-medialive-input.service'
import { AwsElementalMediaLiveInputService } from './aws/aws.elemental-medialive-input.service'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsElementalMediaLiveInputService,
    ElementalMediaLiveInputService,
  ],
  exports: [ElementalMediaLiveInputService],
})
export class ElementalMediaLiveInputModule {}
