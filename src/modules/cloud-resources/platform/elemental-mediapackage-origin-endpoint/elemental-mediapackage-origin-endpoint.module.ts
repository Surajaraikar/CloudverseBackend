import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ElementalMediapackageOriginEndpointService } from './elemental-mediapackage-origin-endpoint.service'
import { AwsMediapackageOriginEndpointService } from './aws/aws.service'

@Module({
  imports: [SecurityModule],
  providers: [
    ElementalMediapackageOriginEndpointService,
    AwsMediapackageOriginEndpointService,
  ],
  exports: [ElementalMediapackageOriginEndpointService],
})
export class ElementalMediapackageOriginEndpointModule {}
