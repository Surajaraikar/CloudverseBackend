import { Module } from '@nestjs/common'
import { ResourceTypeService } from './resource-type.service'
import { ResourceTypeResolver } from './resource-type.resolver'

@Module({
  providers: [ResourceTypeResolver, ResourceTypeService],
})
export class ResourceTypeModule {}
