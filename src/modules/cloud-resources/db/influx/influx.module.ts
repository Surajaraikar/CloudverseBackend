import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { HuaweiInfluxService } from './huawei/huawei.service'
import { InfluxService } from './influx.service'

@Module({
  imports: [SecurityModule],
  providers: [InfluxService, HuaweiInfluxService],
  exports: [InfluxService],
})
export class InfluxModule {}
