import { Module } from '@nestjs/common'
import { TagService } from './tag.service'
import { TagResolver } from './tag.resolver'
import { TagController } from './tag.controller'
import { CloudAuthModule } from '@modules/cloud-auth/cloud-auth.module'
import { SecurityModule } from '@modules/security/security.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

@Module({
  imports: [RedisCacheModule, CloudAuthModule, SecurityModule],
  controllers: [TagController],
  providers: [TagService, TagResolver],
  exports: [TagService],
})
export class TagModule {}
