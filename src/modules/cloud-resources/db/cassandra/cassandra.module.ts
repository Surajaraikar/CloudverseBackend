import { Module } from '@nestjs/common'
import { HuaweiCassandraService } from './huawei/huawei.service'
import { CassandraService } from './cassandra.service'
import { AzureDBCassandraService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    CassandraService,
    HuaweiCassandraService,
    AzureDBCassandraService,
  ],
  exports: [CassandraService],
})
export class CassandraModule {}
