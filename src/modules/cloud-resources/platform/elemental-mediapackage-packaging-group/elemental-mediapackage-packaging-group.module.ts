import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsElementalMediaPackagePackagingGroupService } from './aws/aws.service'
import { ElementalMediaPackagePackagingGroupService } from './elemental-mediapackage-packaging-group.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ElementalMediaPackagePackagingGroupService,
    AwsElementalMediaPackagePackagingGroupService,
  ],
  exports: [ElementalMediaPackagePackagingGroupService],
})
export class ElementalMediaPackagePackagingGroupModule {}
