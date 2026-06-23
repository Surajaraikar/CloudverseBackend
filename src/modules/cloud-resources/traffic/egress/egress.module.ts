import { Module } from '@nestjs/common'
import { EgressService } from './egress.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [EgressService],
  exports: [EgressService],
})
export class EgressModule {}
