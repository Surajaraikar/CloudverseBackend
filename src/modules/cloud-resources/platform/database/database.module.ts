import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { DatabaseService } from './database.service'
import { DoDatabaseService } from './do/do.service'

@Module({
  imports: [SecurityModule],
  providers: [DatabaseService, DoDatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}
