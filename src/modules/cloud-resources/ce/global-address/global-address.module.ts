import { Module } from '@nestjs/common'
import { GlobalAddressService } from './global-address.service'
import { GlobalAddressResolver } from './global-address.resolver'
import { GcpCeGlobalAddressService } from './gcp/gcp.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    GlobalAddressResolver,
    GlobalAddressService,
    GcpCeGlobalAddressService,
  ],
  exports: [GlobalAddressService],
})
export class GlobalAddressModule {}
