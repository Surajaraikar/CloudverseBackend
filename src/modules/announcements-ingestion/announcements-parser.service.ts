import { Injectable, Logger } from '@nestjs/common'
import { createHash } from 'node:crypto'
import { XMLParser } from 'fast-xml-parser'
import { CloudProvider } from '@prisma/client'
import { decode } from 'he'
import {
  AnnouncementFeedDefinition,
  NormalizedAnnouncement,
  ParseResult,
} from './announcements.types'

const SUMMARY_MAX_LENGTH = 400
const GCP_TITLE_MAX_LENGTH = 440

@Injectable()
export class AnnouncementsParserService {
  private readonly logger = new Logger(AnnouncementsParserService.name)
  private readonly parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    textNodeName: '#text',
    cdataPropName: '#text',
    trimValues: true,
    removeNSPrefix: true,
    parseTagValue: false,
    parseAttributeValue: false,
    allowBooleanAttributes: true,
    processEntities: false,
  })

  parseFeed(feed: AnnouncementFeedDefinition, xml: string): ParseResult {
    const sanitized = this.stripBom(xml)
    const parsed = this.parser.parse(sanitized)

    if (parsed?.feed) {
      return this.parseAtomFeed(feed, parsed.feed)
    }

    if (parsed?.rss?.channel || parsed?.channel || parsed?.rss) {
      const channel = parsed.rss?.channel || parsed.channel || parsed.rss
      return this.parseRssFeed(feed, channel)
    }

    throw new Error('Unsupported feed format')
  }

  deriveGcpTitleFromRaw(raw: unknown): string | null {
    if (!raw || typeof raw !== 'object') {
      return null
    }
    const contentHtml = this.normalizeText((raw as any)?.content)
    return (
      this.cleanTitle(
        CloudProvider.GCP,
        this.deriveGcpTitleFromContent(contentHtml),
      ) || null
    )
  }

  deriveTypeFromRaw(
    provider: CloudProvider,
    raw: unknown,
  ): string | null {
    if (!raw || typeof raw !== 'object') {
      return null
    }

    const rawTitle = this.normalizeText((raw as any)?.title)
    const contentHtml = this.normalizeText((raw as any)?.content)
    const categories = this.normalizeStringArray((raw as any)?.category)

    return this.deriveType(provider, rawTitle, contentHtml, categories)
  }

  private parseAtomFeed(
    feed: AnnouncementFeedDefinition,
    parsedFeed: any,
  ): ParseResult {
    const entries = this.asArray(parsedFeed.entry)
    const items: NormalizedAnnouncement[] = []
    let errors = 0

    for (const entry of entries) {
      const normalized = this.normalizeAtomEntry(feed, entry)
      if (!normalized) {
        errors += 1
        continue
      }
      items.push(normalized)
    }

    return { items, errors }
  }

  private parseRssFeed(
    feed: AnnouncementFeedDefinition,
    channel: any,
  ): ParseResult {
    const entries = this.asArray(channel?.item)
    const items: NormalizedAnnouncement[] = []
    let errors = 0

    for (const entry of entries) {
      const normalized = this.normalizeRssItem(feed, entry)
      if (!normalized) {
        errors += 1
        continue
      }
      items.push(normalized)
    }

    return { items, errors }
  }

  private normalizeAtomEntry(
    feed: AnnouncementFeedDefinition,
    entry: any,
  ): NormalizedAnnouncement | null {
    const contentHtml = this.normalizeText(entry?.content)
    const rawTitle =
      feed.provider === CloudProvider.GCP
        ? this.deriveGcpTitleFromContent(contentHtml) ||
          this.normalizeText(entry?.title)
        : this.normalizeText(entry?.title)
    const title = this.cleanTitle(feed.provider, rawTitle) || rawTitle
    const type = this.deriveType(
      feed.provider,
      rawTitle,
      contentHtml,
      this.normalizeStringArray(entry?.category),
    )
    const url = this.findAtomLink(entry?.link)
    const publishedAt = this.parseDate(entry?.updated || entry?.published)
    const rawId = this.normalizeText(entry?.id)
    const summary =
      this.normalizeSummary(contentHtml) ||
      this.normalizeSummary(entry?.summary)

    if (!title || !url || !publishedAt) {
      this.logger.warn('Skipping Atom entry with missing fields.')
      return null
    }

    const raw = entry || null

    return {
      provider: feed.provider,
      service: feed.service,
      title,
      url,
      publishedAt,
      type,
      summary,
      rawId: rawId || this.buildFallbackId(title, url, publishedAt),
      raw,
    }
  }

  private normalizeRssItem(
    feed: AnnouncementFeedDefinition,
    entry: any,
  ): NormalizedAnnouncement | null {
    const rawTitle = this.normalizeText(entry?.title)
    const title = this.cleanTitle(feed.provider, rawTitle) || rawTitle
    const type = this.deriveType(
      feed.provider,
      rawTitle,
      null,
      this.normalizeStringArray(entry?.category),
    )
    const url = this.normalizeText(entry?.link)
    const publishedAt = this.parseDate(
      entry?.pubDate || entry?.updated || entry?.published,
    )
    const rawGuid = this.normalizeText(entry?.guid)
    const rawId = rawGuid || url
    const summary =
      this.normalizeSummary(entry?.description) ||
      this.normalizeSummary(entry?.encoded)

    if (!title || !url || !publishedAt) {
      this.logger.warn('Skipping RSS item with missing fields.')
      return null
    }

    return {
      provider: feed.provider,
      service: feed.service,
      title,
      url,
      publishedAt,
      type,
      summary,
      rawId: rawId || this.buildFallbackId(title, url, publishedAt),
      raw: entry || null,
    }
  }

  private normalizeText(value: any): string | null {
    if (value === null || value === undefined) {
      return null
    }

    if (Array.isArray(value)) {
      const parts = value
        .map((item) => this.normalizeText(item))
        .filter(Boolean)
      if (parts.length === 0) {
        return null
      }
      return parts.join(' ').trim()
    }

    if (typeof value === 'string' || typeof value === 'number') {
      const text = String(value).trim()
      return text.length > 0 ? decode(text) : null
    }

    if (typeof value === 'object') {
      const textCandidate =
        value['#text'] ??
        value.__cdata ??
        value._text ??
        value['@_href']
      const normalized = this.normalizeText(textCandidate)
      if (normalized) {
        return normalized
      }
    }

    return null
  }

  private normalizeSummary(value: any): string | null {
    const raw = this.normalizeText(value)
    if (!raw) {
      return null
    }

    const stripped = raw.replace(/<[^>]+>/g, ' ')
    const collapsed = stripped.replace(/\s+/g, ' ').trim()
    if (!collapsed) {
      return null
    }

    return collapsed.length > SUMMARY_MAX_LENGTH
      ? collapsed.slice(0, SUMMARY_MAX_LENGTH)
      : collapsed
  }

  private parseDate(value: any): Date | null {
    const raw = this.normalizeText(value)
    if (!raw) {
      return null
    }
    const parsed = new Date(raw)
    if (Number.isNaN(parsed.getTime())) {
      return null
    }
    return parsed
  }

  private deriveGcpTitleFromContent(html: string | null): string | null {
    const heading = this.extractFirstHeading(html)
    if (heading?.text) {
      return heading.text
    }

    const paragraph = this.extractFirstParagraph(html)
    if (paragraph) {
      return paragraph
    }

    return null
  }

  private deriveType(
    provider: CloudProvider,
    title: string | null,
    contentHtml: string | null,
    categories: string[],
  ): string | null {
    if (provider === CloudProvider.GCP) {
      return this.extractGcpTypeFromContent(contentHtml) || 'announcement'
    }

    if (provider === CloudProvider.AZURE) {
      return (
        this.extractAzureTypeFromTitle(title) ||
        this.extractAzureTypeFromCategories(categories) ||
        'announcement'
      )
    }

    if (provider === CloudProvider.AWS) {
      return this.extractAwsTypeFromCategories(categories) || 'announcement'
    }

    return 'announcement'
  }

  private cleanTitle(
    provider: CloudProvider,
    title: string | null,
  ): string | null {
    if (!title) {
      return null
    }

    let cleaned = title.trim()

    if (provider === CloudProvider.AZURE) {
      cleaned = cleaned.replace(/^\[[^\]]+\]\s*/i, '')
      cleaned = cleaned.replace(
        /^(public preview|private preview|generally available|general availability|preview|in preview|in development|launched)\s*:\s*/i,
        '',
      )
    }

    if (provider === CloudProvider.GCP) {
      cleaned = cleaned.replace(/^\[[^\]]+\]\s*/i, '')
      cleaned = cleaned.replace(
        /^(generally available|general availability|public preview|private preview|preview|in preview|in development|announcement|change|feature|deprecated|removed)\s*:\s*/i,
        '',
      )
      cleaned = this.shortenTitle(cleaned, GCP_TITLE_MAX_LENGTH)
    }

    cleaned = cleaned.replace(/\s+/g, ' ').trim()
    return cleaned || title
  }

  private shortenTitle(text: string, maxLength: number): string {
    if (text.length <= maxLength) {
      return text
    }

    const truncated = text.slice(0, maxLength)
    const lastSpace = truncated.lastIndexOf(' ')
    if (lastSpace > 40) {
      return `${truncated.slice(0, lastSpace)}...`
    }

    return `${truncated}...`
  }

  private normalizeStringArray(value: any): string[] {
    if (!value) {
      return []
    }
    if (Array.isArray(value)) {
      return value
        .map((item) => this.normalizeText(item))
        .filter(Boolean) as string[]
    }
    const single = this.normalizeText(value)
    return single ? [single] : []
  }

  private extractGcpTypeFromContent(html: string | null): string | null {
    if (!html) {
      return null
    }
    const headings = Array.from(html.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi))
      .map((match) =>
        match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
      )
      .filter(Boolean)

    for (const heading of headings) {
      const mapped = this.mapTypeKeyword(heading)
      if (mapped) {
        return mapped
      }
    }

    return null
  }

  private extractAzureTypeFromTitle(title: string | null): string | null {
    if (!title) {
      return null
    }

    const bracketMatch = title.match(/^\[([^\]]+)\]/)
    if (bracketMatch?.[1]) {
      const mapped = this.mapTypeKeyword(bracketMatch[1])
      if (mapped) {
        return mapped
      }
    }

    const prefixMatch = title.match(
      /^(public preview|private preview|generally available|general availability|preview|in preview|in development|launched|retirement|update)\s*:/i,
    )
    if (prefixMatch?.[1]) {
      const mapped = this.mapTypeKeyword(prefixMatch[1])
      if (mapped) {
        return mapped
      }
    }

    return this.mapTypeKeyword(title)
  }

  private extractAzureTypeFromCategories(categories: string[]): string | null {
    for (const category of categories) {
      const mapped = this.mapTypeKeyword(category)
      if (mapped) {
        return mapped
      }
    }
    return null
  }

  private extractAwsTypeFromCategories(categories: string[]): string | null {
    for (const category of categories) {
      const mapped = this.mapTypeKeyword(category)
      if (mapped) {
        return mapped
      }
    }
    return null
  }

  private mapTypeKeyword(value: string): string | null {
    const normalized = value.trim().toLowerCase()

    if (
      normalized.includes('general availability') ||
      normalized.includes('generally available') ||
      normalized === 'launched' ||
      /\bga\b/.test(normalized)
    ) {
      return 'general_availability'
    }
    if (normalized.includes('public preview')) {
      return 'preview'
    }
    if (normalized.includes('private preview')) {
      return 'preview'
    }
    if (
      normalized.includes('in preview') ||
      normalized.includes('preview')
    ) {
      return 'preview'
    }
    if (normalized.includes('in development')) {
      return 'in_development'
    }
    if (
      normalized.includes('retirement') ||
      normalized.includes('retirements') ||
      normalized.includes('retire')
    ) {
      return 'retirement'
    }
    if (
      normalized.includes('deprecated') ||
      normalized.includes('deprecation')
    ) {
      return 'deprecated'
    }
    if (normalized.includes('removed')) {
      return 'removed'
    }
    if (normalized.includes('announcement')) {
      return 'announcement'
    }
    if (normalized.includes('feature')) {
      return 'feature'
    }
    if (normalized.includes('change')) {
      return 'change'
    }
    if (normalized.includes('security')) {
      return 'security'
    }
    if (normalized.includes('update')) {
      return 'update'
    }

    return null
  }

  private findAtomLink(linkNode: any): string | null {
    const links = this.asArray(linkNode)
    if (links.length === 0) {
      return null
    }

    const alternate = links.find((link) => link?.['@_rel'] === 'alternate')
    const primary = alternate || links[0]
    const href =
      this.normalizeText(primary?.['@_href']) ||
      this.normalizeText(primary?.href) ||
      this.normalizeText(primary)

    return href
  }

  private asArray<T>(value: T | T[] | undefined): T[] {
    if (!value) {
      return []
    }
    return Array.isArray(value) ? value : [value]
  }

  private buildFallbackId(
    title: string,
    url: string,
    publishedAt: Date,
  ): string {
    const hash = createHash('sha256')
    hash.update(`${title}|${url}|${publishedAt.toISOString()}`)
    return hash.digest('hex')
  }

  private extractFirstHeading(
    html: string | null,
  ): { id?: string; text: string } | null {
    if (!html) {
      return null
    }

    const match = html.match(/<h4\b([^>]*)>([\s\S]*?)<\/h4>/i)
    if (!match) {
      return null
    }

    const attrs = match[1] || ''
    const textRaw = match[2] || ''
    const idMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i)
    const id = idMatch ? idMatch[1] : undefined
    const text = textRaw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

    if (!text) {
      return null
    }

    return { id, text }
  }

  private extractFirstParagraph(html: string | null): string | null {
    if (!html) {
      return null
    }

    const match = html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)
    if (!match) {
      return null
    }

    const text = match[1]
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()

    return text || null
  }

  private stripBom(input: string): string {
    return input.replace(/^\uFEFF/, '')
  }
}
