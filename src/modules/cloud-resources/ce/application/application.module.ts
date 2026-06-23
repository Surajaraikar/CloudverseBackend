import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ApplicationService } from './application.service'
import { DoApplicationService } from './do/do.service'

@Module({
  imports: [SecurityModule],
  providers: [ApplicationService, DoApplicationService],
  exports: [ApplicationService],
})
export class ApplicationModule {}
