import { Module } from '@nestjs/common'
import { SnapshotMappingDailyService } from './snapshot-mapping-daily.service'
import { SnapshotTagMappingService } from './snapshot-tag-mapping.service'
import { SnapshotOrganizationTagConditionService } from './snapshot-organization-tag-condition.service'
import { SnapshotResourceService } from './snapshot-resource.service'

@Module({
  providers: [
    SnapshotMappingDailyService,
    SnapshotTagMappingService,
    SnapshotOrganizationTagConditionService,
    SnapshotResourceService,
  ],
  exports: [
    SnapshotMappingDailyService,
    SnapshotTagMappingService,
    SnapshotOrganizationTagConditionService,
  ],
})
export class SnapshotResourceModule {}
