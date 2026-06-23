import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { WorkspaceService } from '@modules/cloud-resources/aws/workspace/workspace.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, WorkspaceService],
  exports: [WorkspaceService],
})
export class WorkspaceModule {}
