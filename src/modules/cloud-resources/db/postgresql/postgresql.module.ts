import { Module } from '@nestjs/common'
import { PostgreSQLService } from './postgresql.service'
import { AzureDatabasePostgreSQLService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [PostgreSQLService, AzureDatabasePostgreSQLService],
  exports: [PostgreSQLService],
})
export class PostgresqlModule {}
