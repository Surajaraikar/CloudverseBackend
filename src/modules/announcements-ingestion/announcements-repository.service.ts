import { Injectable } from '@nestjs/common'
import { CloudProvider, Prisma } from '@prisma/client'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  NormalizedAnnouncement,
  PersistResult,
} from './announcements.types'

@Injectable()
export class AnnouncementsRepositoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findGcpAnnouncementsWithDateTitle(): Promise<
    { id: number; title: string; raw: Prisma.JsonValue | null }[]
  > {
    const regex =
      '^(January|February|March|April|May|June|July|August|September|October|November|December) [0-9]{1,2}, [0-9]{4}$'

    return this.prisma.$queryRaw<
      { id: number; title: string; raw: Prisma.JsonValue | null }[]
    >`
      SELECT id, title, raw
      FROM announcement
      WHERE provider = ${CloudProvider.GCP}::"CloudProvider"
        AND raw IS NOT NULL
        AND title ~ ${regex}
    `
  }

  async findAnnouncementsMissingType(): Promise<
    { id: number; provider: CloudProvider; raw: Prisma.JsonValue | null }[]
  > {
    return this.prisma.announcement.findMany({
      where: {
        type: null,
      },
      select: {
        id: true,
        provider: true,
        raw: true,
      },
    })
  }

  async updateTitle(id: number, title: string): Promise<void> {
    await this.prisma.announcement.update({
      where: { id },
      data: { title },
    })
  }

  async updateType(id: number, type: string): Promise<void> {
    await this.prisma.announcement.update({
      where: { id },
      data: { type },
    })
  }

  async upsertAnnouncements(
    items: NormalizedAnnouncement[],
  ): Promise<PersistResult> {
    if (items.length === 0) {
      return { inserted: 0, updated: 0, skipped: 0 }
    }

    const provider = items[0].provider
    const service = items[0].service
    const rawIds = items.map((item) => item.rawId)

    const existing = await this.prisma.announcement.findMany({
      where: {
        provider,
        service,
        rawId: { in: rawIds },
      },
      select: {
        id: true,
        rawId: true,
        title: true,
        url: true,
        summary: true,
        publishedAt: true,
        type: true,
      },
    })

    const existingByRawId = new Map(existing.map((row) => [row.rawId, row]))
    const creates: Prisma.AnnouncementCreateManyInput[] = []
    const updates: { id: number; data: Prisma.AnnouncementUpdateInput }[] = []

    let skipped = 0

    for (const item of items) {
      const current = existingByRawId.get(item.rawId)
      if (!current) {
        creates.push({
          provider: item.provider,
          service: item.service,
          title: item.title,
          url: item.url,
          publishedAt: item.publishedAt,
          type: item.type,
          summary: item.summary,
          rawId: item.rawId,
          raw: item.raw ?? undefined,
        })
        continue
      }

      const needsUpdate =
        current.title !== item.title ||
        current.url !== item.url ||
        current.summary !== item.summary ||
        current.publishedAt.getTime() !== item.publishedAt.getTime() ||
        current.type !== item.type

      if (!needsUpdate) {
        skipped += 1
        continue
      }

      updates.push({
        id: current.id,
        data: {
          title: item.title,
          url: item.url,
          publishedAt: item.publishedAt,
          summary: item.summary,
          type: item.type,
          raw: item.raw ?? undefined,
        },
      })
    }

    let inserted = 0
    if (creates.length > 0) {
      const result = await this.prisma.announcement.createMany({
        data: creates,
        skipDuplicates: true,
      })
      inserted = result.count
    }

    let updated = 0
    if (updates.length > 0) {
      for (const chunk of this.chunk(updates, 50)) {
        await this.prisma.$transaction(
          chunk.map((update) =>
            this.prisma.announcement.update({
              where: { id: update.id },
              data: update.data,
            }),
          ),
        )
        updated += chunk.length
      }
    }

    return {
      inserted,
      updated,
      skipped,
    }
  }

  private chunk<T>(items: T[], size: number): T[][] {
    const chunks: T[][] = []
    for (let i = 0; i < items.length; i += size) {
      chunks.push(items.slice(i, i + size))
    }
    return chunks
  }
}
