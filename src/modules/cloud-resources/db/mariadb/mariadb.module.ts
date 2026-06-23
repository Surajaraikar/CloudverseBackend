import { Module } from '@nestjs/common'
import { MariadbService } from './mariadb.service'
import { AzureDatabaseMariaDBService } from './azure/azure.service'
import { TccDatabaseMariaDBService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    MariadbService,
    AzureDatabaseMariaDBService,
    TccDatabaseMariaDBService,
  ],
  exports: [MariadbService],
})
export class MariadbModule {}
