import { Module } from '@nestjs/common'
import { ServiceAccountsService } from './service-accounts.service'
import { ServiceAccountsResolver } from './service-accounts.resolver'
import { IntegrationsModule } from '../integrations/integrations.module'

@Module({
  imports: [IntegrationsModule],
  providers: [ServiceAccountsResolver, ServiceAccountsService],
})
export class ServiceAccountsModule {}
