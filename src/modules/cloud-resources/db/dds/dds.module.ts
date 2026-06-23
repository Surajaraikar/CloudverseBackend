import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { DdsService } from './dds.service'
import { HuaweiDdsService } from './huawei/huawei.service'

@Module({
  imports: [SecurityModule],
  providers: [DdsService, HuaweiDdsService],
  exports: [DdsService],
})
export class DdsModule {}
