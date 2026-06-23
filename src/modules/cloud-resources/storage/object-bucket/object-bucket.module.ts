import { Module } from '@nestjs/common'
import { ObjectBucketService } from './object-bucket.service'
import { GcpObjectBucketService } from './gcp/gcp.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [ObjectBucketService, GcpObjectBucketService],
  exports: [ObjectBucketService],
})
export class ObjectBucketModule {}
