import { Module } from '@nestjs/common'
import { DataMappingService } from './data-mapping.service'
import { TaggingModule } from './tagging/tagging.module'
import { JobInfoModule } from '../job-info/job-info.module'
import { DataMappingRouting } from './factories/data-mapping-routing.factory'
import { TagModule } from '../tag/tag.module'

@Module({
  imports: [TaggingModule, JobInfoModule, TagModule],
  providers: [DataMappingService, DataMappingRouting],
  exports: [DataMappingService],
})
export class DataMappingModule {}
