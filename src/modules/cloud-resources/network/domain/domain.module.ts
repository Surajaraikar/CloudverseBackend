import { Module } from '@nestjs/common'
import { DomainService } from './domain.service'
import { AwsDomainService } from './aws/aws.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [DomainService, AwsDomainService],
  exports: [DomainService],
})
export class DomainModule {}
