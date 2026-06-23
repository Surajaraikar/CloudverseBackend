import axios from 'axios'
import { Injectable, Logger } from '@nestjs/common'
import { AnnouncementFeedDefinition } from './announcements.types'

export interface FeedFetchResult {
  xml: string
  contentType: string | undefined
}

@Injectable()
export class AnnouncementsFeedFetcherService {
  private readonly logger = new Logger(AnnouncementsFeedFetcherService.name)
  private readonly timeoutMs = Number(
    process.env.ANNOUNCEMENTS_FEED_TIMEOUT_MS || 15000,
  )
  private readonly maxRetries = Number(
    process.env.ANNOUNCEMENTS_FEED_MAX_RETRIES || 3,
  )
  private readonly backoffBaseMs = Number(
    process.env.ANNOUNCEMENTS_FEED_BACKOFF_MS || 500,
  )
  private readonly backoffCapMs = Number(
    process.env.ANNOUNCEMENTS_FEED_BACKOFF_CAP_MS || 8000,
  )

  async fetchFeed(
    feed: AnnouncementFeedDefinition,
  ): Promise<FeedFetchResult> {
    const result = await this.fetchWithRetry(feed)
    return result
  }

  private async fetchWithRetry(
    feed: AnnouncementFeedDefinition,
  ): Promise<FeedFetchResult> {
    let attempt = 0
    while (true) {
      try {
        const response = await axios.get<string>(feed.url, {
          timeout: this.timeoutMs,
          responseType: 'text',
          transformResponse: (data) => data,
          headers: {
            Accept: 'application/rss+xml, application/atom+xml, text/xml, */*',
            'User-Agent': 'cloud-provider-driver/announcements-ingestion',
          },
          validateStatus: (status) => status >= 200 && status < 400,
        })

        const contentType = response.headers?.['content-type']
        const xml =
          typeof response.data === 'string'
            ? response.data
            : String(response.data)

        return { xml, contentType }
      } catch (error) {
        attempt += 1
        if (!this.shouldRetry(error) || attempt > this.maxRetries) {
          this.logger.error(
            `Failed to fetch feed ${feed.url} after ${attempt} attempts`,
            (error as Error).stack,
          )
          throw error
        }

        const delay = this.getBackoffDelay(attempt)
        this.logger.warn(
          `Retrying feed ${feed.url} in ${delay}ms (attempt ${attempt}/${this.maxRetries})`,
        )
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
  }

  private shouldRetry(error: unknown): boolean {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      if (!status) {
        return true
      }
      if (status === 429) {
        return true
      }
      return status >= 500 && status < 600
    }

    return false
  }

  private getBackoffDelay(attempt: number): number {
    const expDelay = this.backoffBaseMs * Math.pow(2, attempt - 1)
    const capped = Math.min(expDelay, this.backoffCapMs)
    const jitter = Math.floor(Math.random() * this.backoffBaseMs)
    return capped + jitter
  }
}
