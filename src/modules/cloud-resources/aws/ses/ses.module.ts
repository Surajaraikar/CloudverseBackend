import { Module } from '@nestjs/common'
import { SESIdentityService } from '@modules/cloud-resources/aws/ses/ses-identity.service'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SESConfigurationSetService } from '@modules/cloud-resources/aws/ses/ses-configuration-set.service'
import { SESContactListService } from '@modules/cloud-resources/aws/ses/ses-contact-list.service'
import { SESDedicatedIpPoolService } from '@modules/cloud-resources/aws/ses/ses-dedicated-ip-pool.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ClientAccountService,
    SESIdentityService,
    SESConfigurationSetService,
    SESContactListService,
    SESDedicatedIpPoolService,
  ],
  exports: [
    SESIdentityService,
    SESConfigurationSetService,
    SESContactListService,
    SESDedicatedIpPoolService,
  ],
})
export class SESModule {}
