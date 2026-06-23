import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '@modules/prisma/prisma.service'
import csvParser from 'csv-parser'
import { Readable } from 'stream'

type EventFilters = {
  orgId: number
  fromDate?: Date
  toDate?: Date
  eventName?: string
  serviceName?: string
  provider?: string
  type?: string
}

type EventWriteInput = {
  orgId: number
  eventId?: string
  eventName?: string
  serviceName?: string
  type?: string
  provider?: string
  scope?: string[]
  startDate?: Date
  endDate?: Date
  expectedDirection?: string
  expectedCost?: string
  expectedImpact?: string
  expectedServices?: string
  criticality?: string
  eventImpact?: number
  confidence?: number
  owner?: string
  comments?: string
  linkedPredictiveAnomaly?: string[]
  marked?: boolean
}

type BulkUploadError = {
  rowNumber: number
  message: string
}

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  async getEvents(filters: EventFilters) {
    const whereClause = this.buildWhereClause(filters, false)

    return this.prisma.connectSlaveDB().$queryRaw<any[]>(Prisma.sql`
      SELECT *
      FROM "cloud_provider_driver"."events"
      ${whereClause}
      ORDER BY "startDate" DESC NULLS LAST, "id" DESC
    `)
  }

  async getEventCountByWeek(filters: EventFilters) {
    const whereClause = this.buildWhereClause(filters, true)

    return this.prisma.connectSlaveDB().$queryRaw<
      Array<{ weekStart: Date; count: number }>
    >(Prisma.sql`
      SELECT
        date_trunc('week', "startDate") AS "weekStart",
        COUNT(*)::int AS "count"
      FROM "cloud_provider_driver"."events"
      ${whereClause}
      GROUP BY "weekStart"
      ORDER BY "weekStart"
    `)
  }

  async getEventCountByDate(filters: EventFilters) {
    const whereClause = this.buildWhereClause(filters, true)

    return this.prisma.connectSlaveDB().$queryRaw<
      Array<{ date: Date; count: number }>
    >(Prisma.sql`
      SELECT
        date_trunc('day', "startDate") AS "date",
        COUNT(*)::int AS "count"
      FROM "cloud_provider_driver"."events"
      ${whereClause}
      GROUP BY "date"
      ORDER BY "date"
    `)
  }

  async getEventCounts(filters: EventFilters) {
    const whereClause = this.buildWhereClause(filters, false)

    const [row] = await this.prisma.connectSlaveDB().$queryRaw<
      Array<{ total_count: number; marked_count: number }>
    >(Prisma.sql`
      SELECT
        COUNT(*)::int AS total_count,
        SUM(CASE WHEN "marked" IS TRUE THEN 1 ELSE 0 END)::int AS marked_count
      FROM "cloud_provider_driver"."events"
      ${whereClause}
    `)

    return {
      totalCount: row?.total_count ?? 0,
      markedCount: row?.marked_count ?? 0,
    }
  }

  async createEvent(input: EventWriteInput) {
    const impactOverride = this.parseExpectedImpact(input.expectedImpact)
    return this.prisma.connectMasterDB().event.create({
      data: {
        orgId: input.orgId,
        eventId: this.toBigInt(input.eventId),
        eventName: input.eventName,
        serviceName: input.serviceName,
        type: input.type,
        provider: input.provider,
        scope: input.scope ?? [],
        startDate: input.startDate,
        endDate: input.endDate,
        expectedDirection:
          impactOverride.expectedDirection ?? input.expectedDirection,
        expectedCost:
          impactOverride.expectedCost ?? this.toBigInt(input.expectedCost),
        expectedServices: input.expectedServices,
        criticality: input.criticality,
        eventImpact: input.eventImpact,
        confidence: input.confidence,
        owner: input.owner,
        comments: input.comments,
        linkedPredictiveAnomaly:
          this.toBigIntArray(input.linkedPredictiveAnomaly) ?? [],
        marked: input.marked,
      },
    })
  }

  async updateEvent(id: number, orgId: number, input: EventWriteInput) {
    const data: Prisma.EventUpdateInput = {}
    const impactOverride = this.parseExpectedImpact(input.expectedImpact)

    if (input.eventId !== undefined) data.eventId = this.toBigInt(input.eventId)
    if (input.eventName !== undefined) data.eventName = input.eventName
    if (input.serviceName !== undefined) data.serviceName = input.serviceName
    if (input.type !== undefined) data.type = input.type
    if (input.provider !== undefined) data.provider = input.provider
    if (input.scope !== undefined) data.scope = input.scope
    if (input.startDate !== undefined) data.startDate = input.startDate
    if (input.endDate !== undefined) data.endDate = input.endDate
    if (impactOverride.expectedDirection !== undefined) {
      data.expectedDirection = impactOverride.expectedDirection
    } else if (input.expectedDirection !== undefined) {
      data.expectedDirection = input.expectedDirection
    }
    if (impactOverride.expectedCost !== undefined) {
      data.expectedCost = impactOverride.expectedCost
    } else if (input.expectedCost !== undefined) {
      data.expectedCost = this.toBigInt(input.expectedCost)
    }
    if (input.expectedServices !== undefined) {
      data.expectedServices = input.expectedServices
    }
    if (input.criticality !== undefined) data.criticality = input.criticality
    if (input.eventImpact !== undefined) data.eventImpact = input.eventImpact
    if (input.confidence !== undefined) data.confidence = input.confidence
    if (input.owner !== undefined) data.owner = input.owner
    if (input.comments !== undefined) data.comments = input.comments
    if (input.linkedPredictiveAnomaly !== undefined) {
      data.linkedPredictiveAnomaly =
        this.toBigIntArray(input.linkedPredictiveAnomaly) ?? []
    }
    if (input.marked !== undefined) data.marked = input.marked

    const existing = await this.prisma.connectSlaveDB().event.findFirst({
      where: { id, orgId },
    })

    if (!existing) return null

    return this.prisma.connectMasterDB().event.update({
      where: { id },
      data,
    })
  }

  async deleteEvent(id: number, orgId: number) {
    const result = await this.prisma.connectMasterDB().event.deleteMany({
      where: { id, orgId },
    })

    return result.count > 0
  }

  async getPredictiveTenantAnomaliesByIds(
    orgId: number,
    ids: number[],
  ) {
    if (!ids.length) return []
    return this.prisma.costDailyByTenantPred.findMany({
      where: {
        orgId,
        id: { in: ids },
        isAnomaly: true,
      },
      orderBy: { date: 'asc' },
    })
  }

  async getPredictiveTenantAnomaliesForRange(
    orgId: number,
    startDate: Date,
    endDate: Date,
    excludeIds: number[] = [],
  ) {
    return this.prisma.costDailyByTenantPred.findMany({
      where: {
        orgId,
        isAnomaly: true,
        date: {
          gte: startDate,
          lte: endDate,
        },
        ...(excludeIds.length ? { id: { notIn: excludeIds } } : {}),
      },
      orderBy: { date: 'asc' },
    })
  }

  private buildWhereClause(
    filters: EventFilters,
    requireStartDate: boolean,
  ): Prisma.Sql {
    const conditions: Prisma.Sql[] = [
      Prisma.sql`"orgId" = ${filters.orgId}`,
    ]

    if (requireStartDate) {
      conditions.push(Prisma.sql`"startDate" IS NOT NULL`)
    }

    if (filters.fromDate) {
      conditions.push(Prisma.sql`"startDate" >= ${filters.fromDate}`)
    }

    if (filters.toDate) {
      conditions.push(Prisma.sql`"startDate" <= ${filters.toDate}`)
    }

    if (filters.eventName) {
      conditions.push(Prisma.sql`"eventName" = ${filters.eventName}`)
    }

    if (filters.serviceName) {
      conditions.push(Prisma.sql`"serviceName" = ${filters.serviceName}`)
    }

    if (filters.provider) {
      conditions.push(Prisma.sql`"provider" = ${filters.provider}`)
    }

    if (filters.type) {
      conditions.push(Prisma.sql`"type" = ${filters.type}`)
    }

    return conditions.length
      ? Prisma.sql`WHERE ${Prisma.join(conditions, ' AND ')}`
      : Prisma.empty
  }

  private toBigInt(value?: string | number | bigint | null): bigint | null {
    if (value === null || value === undefined || value === '') return null
    if (typeof value === 'bigint') return value
    if (typeof value === 'string' && value.trim().startsWith('+')) {
      return BigInt(value.trim().slice(1))
    }
    return BigInt(value)
  }

  private toBigIntArray(
    values?: Array<string | number | bigint> | null,
  ): bigint[] | null {
    if (values === null || values === undefined) return null
    if (!Array.isArray(values)) {
      const single = this.toBigInt(values)
      return single === null ? null : [single]
    }

    const result: bigint[] = []
    for (const value of values) {
      const parsed = this.toBigInt(value)
      if (parsed !== null) result.push(parsed)
    }

    return result
  }

  private parseExpectedImpact(value?: string): {
    expectedCost?: bigint | null
    expectedDirection?: string | null
  } {
    if (!value) return {}

    const match = value.trim().match(/^[+-]?\d+/)
    if (!match) return {}

    const numeric = match[0]
    const expectedCost = this.toBigInt(numeric)
    const expectedDirection = numeric.startsWith('-') ? '-' : '+'

    return {
      expectedCost,
      expectedDirection,
    }
  }

  async bulkUpsertEventsFromCsv(
    stream: NodeJS.ReadableStream,
    orgId: number,
  ) {
    const rows: Array<{ rowNumber: number; data: EventWriteInput }> = []
    const errors: BulkUploadError[] = []
    let rowNumber = 1

    await new Promise<void>((resolve, reject) => {
      stream
        .pipe(
          csvParser({
            mapHeaders: ({ header }) => header?.trim(),
          }),
        )
        .on('data', (row) => {
          rowNumber += 1
          const parsed = this.parseCsvRow(row, rowNumber, orgId)
          if ('error' in parsed) {
            errors.push({ rowNumber, message: parsed.error })
            return
          }
          rows.push({ rowNumber, data: parsed.data })
        })
        .on('error', (error) => reject(error))
        .on('end', () => resolve())
    })

    let created = 0
    let updated = 0
    let failed = errors.length

    for (const item of rows) {
      try {
        const eventId = this.toBigInt(item.data.eventId)
        if (!eventId) {
          failed += 1
          errors.push({
            rowNumber: item.rowNumber,
            message: 'eventId is required for upsert',
          })
          continue
        }

        const existing = await this.prisma.connectSlaveDB().event.findFirst({
          where: { orgId, eventId },
        })

        if (existing) {
          await this.updateEvent(existing.id, orgId, item.data)
          updated += 1
        } else {
          await this.createEvent(item.data)
          created += 1
        }
      } catch (error: any) {
        failed += 1
        errors.push({
          rowNumber: item.rowNumber,
          message: error?.message || 'Failed to upsert event',
        })
      }
    }

    return {
      total: rows.length + errors.length,
      created,
      updated,
      failed,
      errors,
    }
  }

  async bulkUpsertEventsFromCsvText(csvText: string, orgId: number) {
    const stream = Readable.from([csvText])
    return this.bulkUpsertEventsFromCsv(stream, orgId)
  }

  private parseCsvRow(
    row: Record<string, string>,
    rowNumber: number,
    orgId: number,
  ):
    | { data: EventWriteInput }
    | { error: string } {
    const eventIdRaw = row.eventId?.trim()
    const eventName = row.eventName?.trim()
    const serviceName = row.serviceName?.trim()
    const startDateRaw = row.startDate?.trim()
    const endDateRaw = row.endDate?.trim()

    if (!eventIdRaw) {
      return { error: 'eventId is required' }
    }
    if (!this.isValidInteger(eventIdRaw)) {
      return { error: 'eventId must be an integer' }
    }
    if (!eventName) {
      return { error: 'eventName is required' }
    }
    if (!serviceName) {
      return { error: 'serviceName is required' }
    }
    const startDate = this.parseDateValue(startDateRaw)
    const endDate = this.parseDateValue(endDateRaw)
    if (!startDate) {
      return { error: 'startDate is required and must be a valid date' }
    }
    if (!endDate) {
      return { error: 'endDate is required and must be a valid date' }
    }

    const expectedCostRaw = row.expectedCost?.trim()
    const parsedExpectedCost = this.parseSignedCost(expectedCostRaw)
    if (parsedExpectedCost && 'error' in parsedExpectedCost) {
      return { error: parsedExpectedCost.error }
    }

    const linkedPredictiveAnomaly = this.parseLinkedPredictiveAnomaly(
      row.linkedPredictiveAnomaly?.trim(),
    )
    if (linkedPredictiveAnomaly && 'error' in linkedPredictiveAnomaly) {
      return { error: linkedPredictiveAnomaly.error }
    }

    return {
      data: {
        orgId,
        eventId: eventIdRaw,
        eventName,
        serviceName,
        type: row.type?.trim() || undefined,
        provider: row.provider?.trim() || undefined,
        scope: this.parseScope(row.scope),
        startDate,
        endDate,
        expectedDirection:
          parsedExpectedCost && 'expectedDirection' in parsedExpectedCost
            ? parsedExpectedCost.expectedDirection
            : undefined,
        expectedCost:
          parsedExpectedCost && 'expectedCost' in parsedExpectedCost
            ? parsedExpectedCost.expectedCost
            : undefined,
        expectedServices: row.expectedServices?.trim() || undefined,
        criticality: row.criticality?.trim() || undefined,
        eventImpact: this.parseFloatValue(row.eventImpact),
        confidence: this.parseFloatValue(row.confidence),
        owner: row.owner?.trim() || undefined,
        comments: row.comments?.trim() || undefined,
        linkedPredictiveAnomaly:
          linkedPredictiveAnomaly && 'values' in linkedPredictiveAnomaly
            ? linkedPredictiveAnomaly.values
            : undefined,
        marked: this.parseBoolean(row.marked),
      },
    }
  }

  private parseDateValue(value?: string): Date | undefined {
    if (!value) return undefined
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? undefined : date
  }

  private parseScope(value?: string): string[] {
    if (!value) return []
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }

  private parseBoolean(value?: string): boolean | undefined {
    if (!value) return undefined
    const normalized = value.trim().toLowerCase()
    if (['true', '1', 'yes', 'y'].includes(normalized)) return true
    if (['false', '0', 'no', 'n'].includes(normalized)) return false
    return undefined
  }

  private parseFloatValue(value?: string): number | undefined {
    if (!value) return undefined
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : undefined
  }

  private parseSignedCost(value?: string):
    | { expectedCost: string; expectedDirection: string }
    | { error: string }
    | undefined {
    if (!value) return undefined
    const trimmed = value.trim()
    if (!/^[+-]\d+$/.test(trimmed)) {
      return {
        error:
          'expectedCost must be a signed integer like +15 or -20',
      }
    }
    return {
      expectedCost: trimmed,
      expectedDirection: trimmed.startsWith('-') ? '-' : '+',
    }
  }

  private parseLinkedPredictiveAnomaly(value?: string):
    | { values?: string[] }
    | { error: string } {
    if (!value) return { values: undefined }
    const items = value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    if (!items.length) return { values: undefined }

    for (const item of items) {
      if (!this.isValidInteger(item)) {
        return {
          error:
            'linkedPredictiveAnomaly must be a comma-separated list of integers',
        }
      }
    }

    return { values: items }
  }

  private isValidInteger(value: string): boolean {
    return /^\d+$/.test(value.trim())
  }
}
