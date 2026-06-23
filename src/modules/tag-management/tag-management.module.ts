import { Module } from '@nestjs/common'
import { ClickHouseModule } from '@modules/clickhouse/clickhouse.module'
import { PrismaModule } from '@modules/prisma/prisma.module'
import { TagManagementResolver } from './tag-management.resolver'
import { TagManagementService } from './tag-management.service'

@Module({
  imports: [PrismaModule, ClickHouseModule],
  providers: [TagManagementResolver, TagManagementService],
  exports: [TagManagementService],
})
export class TagManagementModule {}
