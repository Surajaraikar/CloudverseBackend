import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { GcpSQLUserService } from './gcp/gcp.service'
import { SQLUserService } from './sql-user.service'

@Module({
  imports: [SecurityModule],
  providers: [SQLUserService, GcpSQLUserService],
  exports: [SQLUserService],
})
export class SQLUserModule {}
