import { CloudProvider, Prisma } from '@prisma/client'

export interface AnnouncementFeedDefinition {
  provider: CloudProvider
  service: string
  url: string
}

export interface NormalizedAnnouncement {
  provider: CloudProvider
  service: string
  title: string
  url: string
  publishedAt: Date
  type: string | null
  summary: string | null
  rawId: string
  raw: Prisma.JsonValue | null
}

export interface ParseResult {
  items: NormalizedAnnouncement[]
  errors: number
}

export interface PersistResult {
  inserted: number
  updated: number
  skipped: number
}

export interface IngestResult {
  inserted: number
  skipped: number
  errors: number
}
