import { Module } from '@nestjs/common'
import { SecurityModule } from '../../../security/security.module'
import { HuaweiMongoService } from './huawei/huawei.service'
import { MongoService } from './mongo.service'

@Module({
  imports: [SecurityModule],
  providers: [MongoService, HuaweiMongoService],
  exports: [MongoService],
})
export class MongoModule {}
