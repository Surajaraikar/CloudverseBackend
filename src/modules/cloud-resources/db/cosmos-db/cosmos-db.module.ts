import { Module } from '@nestjs/common'
import { CosmosDbService } from './cosmos-db.service'
import { CosmosDbResolver } from './cosmos-db.resolver'
import { AzureDBCosmosDBService } from './azure/azure.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [CosmosDbResolver, CosmosDbService, AzureDBCosmosDBService],
  exports: [CosmosDbService],
})
export class CosmosDbModule {}
