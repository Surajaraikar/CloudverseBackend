import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { DatabaseConnectionPoolService } from './database-connection-pool.service'
import { DoDatabaseConnectionPoolService } from './do/do.service'

@Module({
  imports: [SecurityModule],
  providers: [DatabaseConnectionPoolService, DoDatabaseConnectionPoolService],
  exports: [DatabaseConnectionPoolService],
})
export class DatabaseConnectionPoolModule {}
