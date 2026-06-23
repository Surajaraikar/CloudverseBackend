import { Module } from '@nestjs/common'
import { SqlService } from './sql.service'
import { SqlResolver } from './sql.resolver'
import { AzureDatabaseSQLService } from './azure/azure.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [SqlResolver, SqlService, AzureDatabaseSQLService],
  exports: [SqlService],
})
export class SqlModule {}
