import { Module } from '@nestjs/common'
import { TagMappingService } from './tag-mapping.service'
import { TagMappingResolver } from './tag-mapping.resolver'

@Module({
  providers: [TagMappingResolver, TagMappingService],
})
export class TagMappingModule {}
