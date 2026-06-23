import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { OrganizationsRootService } from './organizations-root.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, OrganizationsRootService],
  exports: [OrganizationsRootService],
})
export class OrganizationsRootModule {}
