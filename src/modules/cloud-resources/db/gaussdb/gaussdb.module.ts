import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { GaussdbService } from './gaussdb.service'
import { HuaweiGaussdbService } from './huawei/huawei.service'

@Module({
  imports: [SecurityModule],
  providers: [GaussdbService, HuaweiGaussdbService],
  exports: [GaussdbService],
})
export class GaussdbModule {}
