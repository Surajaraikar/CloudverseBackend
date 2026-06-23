import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { CloudProvider } from '@prisma/client'
import { AnnouncementFeedDefinition } from './announcements.types'

const DEFAULT_FEEDS: AnnouncementFeedDefinition[] = [
  {
    provider: CloudProvider.GCP,
    service: 'compute',
    url: 'https://cloud.google.com/feeds/compute-release-notes.xml',
  },
  {
    provider: CloudProvider.GCP,
    service: 'kubernetes',
    url: 'https://cloud.google.com/feeds/gke-release-notes.xml',
  },
  {
    provider: CloudProvider.GCP,
    service: 'bigquery',
    url: 'https://cloud.google.com/feeds/bigquery-release-notes.xml',
  },
  {
    provider: CloudProvider.AWS,
    service: 'aws-whatsnew',
    url: 'https://aws.amazon.com/about-aws/whats-new/recent/feed/',
  },
  {
    provider: CloudProvider.AZURE,
    service: 'azure-updates',
    url: 'https://www.microsoft.com/releasecommunications/api/v2/Azure/rss',
  },
]

@Injectable()
export class AnnouncementsFeedRegistry {
  private readonly logger = new Logger(AnnouncementsFeedRegistry.name)

  constructor(private readonly configService: ConfigService) {}

  getAllFeeds(): AnnouncementFeedDefinition[] {
    const overrides = this.loadOverrides()
    if (overrides.length === 0) {
      return DEFAULT_FEEDS
    }

    const merged = new Map<string, AnnouncementFeedDefinition>()
    for (const feed of DEFAULT_FEEDS) {
      merged.set(this.toKey(feed), feed)
    }
    for (const override of overrides) {
      merged.set(this.toKey(override), override)
    }

    return Array.from(merged.values())
  }

  getFeed(
    provider: CloudProvider,
    service: string,
  ): AnnouncementFeedDefinition | undefined {
    return this.getAllFeeds().find(
      (feed) => feed.provider === provider && feed.service === service,
    )
  }

  private toKey(feed: AnnouncementFeedDefinition): string {
    return `${feed.provider}:${feed.service}`
  }

  private loadOverrides(): AnnouncementFeedDefinition[] {
    const raw =
      this.configService.get<string>('ANNOUNCEMENTS_FEEDS_JSON') ||
      process.env.ANNOUNCEMENTS_FEEDS_JSON

    if (!raw) {
      return []
    }

    try {
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) {
        this.logger.warn(
          'ANNOUNCEMENTS_FEEDS_JSON must be a JSON array of feed definitions.',
        )
        return []
      }

      const overrides = parsed
        .map((entry) => this.normalizeOverride(entry))
        .filter(Boolean) as AnnouncementFeedDefinition[]

      if (overrides.length === 0) {
        this.logger.warn(
          'ANNOUNCEMENTS_FEEDS_JSON did not contain any valid feed definitions.',
        )
      }

      return overrides
    } catch (error) {
      this.logger.warn(
        `Failed to parse ANNOUNCEMENTS_FEEDS_JSON: ${(error as Error).message}`,
      )
      return []
    }
  }

  private normalizeOverride(
    entry: any,
  ): AnnouncementFeedDefinition | null {
    if (!entry || typeof entry !== 'object') {
      return null
    }

    const provider = entry.provider as CloudProvider
    const service =
      typeof entry.service === 'string' ? entry.service.trim() : ''
    const url = typeof entry.url === 'string' ? entry.url.trim() : ''

    if (
      !provider ||
      !service ||
      !url ||
      !Object.values(CloudProvider).includes(provider)
    ) {
      return null
    }

    return {
      provider,
      service,
      url,
    }
  }
}
