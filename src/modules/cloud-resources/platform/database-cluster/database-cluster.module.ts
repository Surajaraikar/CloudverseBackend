import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { DatabaseClusterService } from './database-cluster.service'
import { DoDatabaseClusterService } from './do/do.service'

@Module({
  imports: [SecurityModule],
  providers: [DatabaseClusterService, DoDatabaseClusterService],
  exports: [DatabaseClusterService],
})
export class DatabaseClusterModule {}
