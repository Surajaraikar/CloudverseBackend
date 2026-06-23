import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ClientAccountService } from '../client-account/client-account.service'
import { FSxFileSystemService } from '@modules/cloud-resources/aws/fsx/fsx-file-system.service'

@Module({
  imports: [SecurityModule],
  providers: [ClientAccountService, FSxFileSystemService],
  exports: [FSxFileSystemService],
})
export class FSxModule {}
