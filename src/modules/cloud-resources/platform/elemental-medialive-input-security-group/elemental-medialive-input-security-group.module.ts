import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ElementalMediaLiveInputSecurityGroupService } from './elemental-medialive-input-security-group.service'
import { AwsElementalMediaLiveInputSecurityGroupService } from './aws/aws.elemental-medialive-input-security-group.service'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsElementalMediaLiveInputSecurityGroupService,
    ElementalMediaLiveInputSecurityGroupService,
  ],
  exports: [ElementalMediaLiveInputSecurityGroupService],
})
export class ElementalMediaLiveInputSecurityGroupModule {}
