import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common'

import { ExternalAuthGuard } from '@common/guards/external-auth.guard'
import { TagService } from './tag.service'
import { SyncDrlMasterTagMappingDto } from './dto/sync-drl-tag-mapping.dto'

@Controller('tags')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @UseGuards(ExternalAuthGuard)
  @Post('sync-drl-tag-mapping')
  @HttpCode(HttpStatus.OK)
  create(@Body() body: SyncDrlMasterTagMappingDto) {
    const { orgId, startDate, endDate, integrationId } = body
    return this.tagService.syncDrlMasterTagMapping(orgId, {
      startDate,
      endDate,
      integrationId,
    })
  }
}
