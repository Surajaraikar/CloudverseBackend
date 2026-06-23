import { Module } from '@nestjs/common'
import { SpotInstanceService } from './spot-instance.service'
import { SpotInstanceResolver } from './spot-instance.resolver'
import { AwsCeSpotInstanceRequestService } from './aws/aws.service'
import { TccCeSpotInstanceService } from './tcc/tcc.services'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    SpotInstanceResolver,
    SpotInstanceService,
    AwsCeSpotInstanceRequestService,
    TccCeSpotInstanceService,
  ],
  exports: [SpotInstanceService],
})
export class SpotInstanceModule {}
