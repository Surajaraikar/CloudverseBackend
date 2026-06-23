import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OrganizationsAccountService } from './organizations-account.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OrganizationsAccountService],
  exports: [OrganizationsAccountService],
})
export class OrganizationsAccountModule {}
