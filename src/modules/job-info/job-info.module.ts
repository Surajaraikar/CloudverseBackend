import { Module } from '@nestjs/common'
import { JobInfoService } from './job-info.service'
import { ResourceTypeService } from '../resource-type/resource-type.service'

@Module({
  providers: [JobInfoService, ResourceTypeService],
  exports: [JobInfoService],
})
export class JobInfoModule {}
