import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AwsMediapackageAssetService } from './aws/aws.service'
import { ElementalMediapackageAssetService } from './elemental-mediapackage-asset.service'

@Module({
  imports: [SecurityModule],
  providers: [ElementalMediapackageAssetService, AwsMediapackageAssetService],
  exports: [ElementalMediapackageAssetService],
})
export class ElementalMediapackageAssetModule {}
