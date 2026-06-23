import { Module } from '@nestjs/common'
import { MysqlService } from './mysql.service'
import { AzureDatabaseMySQLService } from './azure/azure.service'
import { TccDatabaseMySqlDbService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    MysqlService,
    AzureDatabaseMySQLService,
    TccDatabaseMySqlDbService,
  ],
  exports: [MysqlService],
})
export class MysqlModule {}
