import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { PrismaModule } from '@modules/prisma/prisma.module'
import { AnnouncementsFeedRegistry } from './announcements-feed.registry'
import { AnnouncementsFeedFetcherService } from './announcements-feed-fetcher.service'
import { AnnouncementsParserService } from './announcements-parser.service'
import { AnnouncementsRepositoryService } from './announcements-repository.service'
import { AnnouncementsIngestionService } from './announcements-ingestion.service'
import { AnnouncementsQueryService } from './announcements-query.service'
import { AnnouncementsResolver } from './announcements.resolver'

@Module({
  imports: [PrismaModule, ConfigModule],
  providers: [
    AnnouncementsFeedRegistry,
    AnnouncementsFeedFetcherService,
    AnnouncementsParserService,
    AnnouncementsRepositoryService,
    AnnouncementsIngestionService,
    AnnouncementsQueryService,
    AnnouncementsResolver,
  ],
  exports: [AnnouncementsIngestionService],
})
export class AnnouncementsIngestionModule {}
