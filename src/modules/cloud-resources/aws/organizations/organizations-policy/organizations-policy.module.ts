import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OrganizationsPolicyService } from './organizations-policy.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OrganizationsPolicyService],
  exports: [OrganizationsPolicyService],
})
export class OrganizationsPolicyModule {}
