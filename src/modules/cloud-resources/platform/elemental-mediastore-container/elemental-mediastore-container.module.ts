import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'
import { ElementalMediaStoreContainerService } from './elemental-mediastore-container.service'
import { AwsPlatformElementalMediaStoreContainerService } from './aws/aws.elemental-mediastore-container.service'

@Module({
  imports: [SecurityModule],
  providers: [
    AwsPlatformElementalMediaStoreContainerService,
    ElementalMediaStoreContainerService,
  ],
  exports: [ElementalMediaStoreContainerService],
})
export class ElementalMediaStoreContainerModule {}
