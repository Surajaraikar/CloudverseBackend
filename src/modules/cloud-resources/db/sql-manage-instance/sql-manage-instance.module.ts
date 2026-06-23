import { Module } from '@nestjs/common'
import { SqlManageInstanceService } from './sql-manage-instance.service'
import { SqlManageInstanceResolver } from './sql-manage-instance.resolver'
import { AzureDBSQLManageInstanceService } from './azure/azure.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    SqlManageInstanceResolver,
    SqlManageInstanceService,
    AzureDBSQLManageInstanceService,
  ],
  exports: [SqlManageInstanceService],
})
export class SqlManageInstanceModule {}
