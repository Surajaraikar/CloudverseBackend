import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { GcpSQLDatabaseService } from './gcp/gcp.service'
import { SQLDatabaseService } from './sql-database.service'

@Module({
  imports: [SecurityModule],
  providers: [SQLDatabaseService, GcpSQLDatabaseService],
  exports: [SQLDatabaseService],
})
export class SQLDatabaseModule {}
