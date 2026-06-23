import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@prisma/client'
import { AnnouncementsFeedRegistry } from './announcements-feed.registry'
import { AnnouncementsFeedFetcherService } from './announcements-feed-fetcher.service'
import { AnnouncementsParserService } from './announcements-parser.service'
import { AnnouncementsRepositoryService } from './announcements-repository.service'
import {
  AnnouncementFeedDefinition,
  IngestResult,
  NormalizedAnnouncement,
} from './announcements.types'

@Injectable()
export class AnnouncementsIngestionService {
  private readonly logger = new Logger(AnnouncementsIngestionService.name)

  constructor(
    private readonly feedRegistry: AnnouncementsFeedRegistry,
    private readonly feedFetcher: AnnouncementsFeedFetcherService,
    private readonly parser: AnnouncementsParserService,
    private readonly repository: AnnouncementsRepositoryService,
  ) {}

  async ingestAllFeeds(): Promise<IngestResult> {
    const feeds = this.feedRegistry.getAllFeeds()
    const totals: IngestResult = { inserted: 0, skipped: 0, errors: 0 }

    for (const feed of feeds) {
      try {
        const result = await this.ingestFeedDefinition(feed)
        totals.inserted += result.inserted
        totals.skipped += result.skipped
        totals.errors += result.errors
      } catch (error) {
        totals.errors += 1
        this.logger.error(
          `Feed ingestion failed for ${feed.provider}/${feed.service}`,
          (error as Error).stack,
        )
      }
    }

    await this.backfillGcpTitles()
    await this.backfillAnnouncementTypes()
    return totals
  }

  async ingestFeed(
    provider: CloudProvider,
    service: string,
  ): Promise<IngestResult> {
    const feed = this.feedRegistry.getFeed(provider, service)
    if (!feed) {
      throw new Error(`Unknown feed for provider ${provider} service ${service}`)
    }

    return this.ingestFeedDefinition(feed)
  }

  private async ingestFeedDefinition(
    feed: AnnouncementFeedDefinition,
  ): Promise<IngestResult> {
    const { xml, contentType } = await this.feedFetcher.fetchFeed(feed)
    const { items, errors: parseErrors } = this.parser.parseFeed(feed, xml)

    const { deduped, duplicateCount } = this.dedupe(items)
    const persistResult = await this.repository.upsertAnnouncements(deduped)

    const skipped = persistResult.skipped + duplicateCount
    const inserted = persistResult.inserted

    this.logger.log(
      `Ingested ${feed.provider}/${feed.service}: fetched=${items.length} inserted=${inserted} updated=${persistResult.updated} skipped=${skipped} errors=${parseErrors}`,
    )
    if (contentType) {
      this.logger.debug(
        `Feed content-type for ${feed.provider}/${feed.service}: ${contentType}`,
      )
    }

    return {
      inserted,
      skipped,
      errors: parseErrors,
    }
  }

  private async backfillGcpTitles(): Promise<void> {
    const candidates =
      await this.repository.findGcpAnnouncementsWithDateTitle()
    if (candidates.length === 0) {
      return
    }

    let updated = 0
    for (const candidate of candidates) {
      const derivedTitle = this.parser.deriveGcpTitleFromRaw(candidate.raw)
      if (!derivedTitle || derivedTitle === candidate.title) {
        continue
      }
      await this.repository.updateTitle(candidate.id, derivedTitle)
      updated += 1
    }

    if (updated > 0) {
      this.logger.log(
        `Backfilled ${updated} GCP announcement titles from stored raw content.`,
      )
    }
  }

  private async backfillAnnouncementTypes(): Promise<void> {
    const candidates = await this.repository.findAnnouncementsMissingType()
    if (candidates.length === 0) {
      return
    }

    let updated = 0
    for (const candidate of candidates) {
      if (!candidate.raw) {
        continue
      }
      const derivedType = this.parser.deriveTypeFromRaw(
        candidate.provider,
        candidate.raw,
      )
      if (!derivedType) {
        continue
      }
      await this.repository.updateType(candidate.id, derivedType)
      updated += 1
    }

    if (updated > 0) {
      this.logger.log(`Backfilled ${updated} announcement types.`)
    }
  }

  private dedupe(items: NormalizedAnnouncement[]): {
    deduped: NormalizedAnnouncement[]
    duplicateCount: number
  } {
    const seen = new Set<string>()
    const deduped: NormalizedAnnouncement[] = []
    let duplicateCount = 0

    for (const item of items) {
      const key = `${item.provider}:${item.service}:${item.rawId}`
      if (seen.has(key)) {
        duplicateCount += 1
        continue
      }
      seen.add(key)
      deduped.push(item)
    }

    return { deduped, duplicateCount }
  }
}
