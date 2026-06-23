import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from '@common/decorators/current-user.decorator'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import DateUtil from '../../utils/date.util'
import { EventsService } from './events.service'
import { EventsFilterInput } from './dto/events-filter.input'
import { CreateEventInput } from './dto/create-event.input'
import { UpdateEventInput } from './dto/update-event.input'
import { EventEntity } from './entities/event.entity'
import { EventCountByWeekEntity } from './entities/event-count-by-week.entity'
import { EventCountByDateEntity } from './entities/event-count-by-date.entity'
import { EventListWithCountsEntity } from './entities/event-list-with-counts.entity'
import moment from 'moment'

@Resolver()
export class EventsResolver {
  constructor(private readonly eventsService: EventsService) {}

  @Query(() => [EventEntity], { name: 'events' })
  async getEvents(
    @CurrentUser() user: CurrentUserInterface,
    @Args('filter', { type: () => EventsFilterInput, nullable: true })
    filter?: EventsFilterInput,
  ) {
    const rows = await this.eventsService.getEvents({
      orgId: user.orgId,
      fromDate: filter?.fromDate,
      toDate: filter?.toDate,
      eventName: filter?.eventName,
      serviceName: filter?.serviceName,
      provider: filter?.provider,
      type: filter?.type,
    })

    return this.attachPredictiveAnomalies(rows, user.orgId)
  }

  @Mutation(() => EventEntity, { name: 'createEvent' })
  async createEvent(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input', { type: () => CreateEventInput }) input: CreateEventInput,
  ) {
    const row = await this.eventsService.createEvent({
      orgId: user.orgId,
      eventId: input.eventId,
      eventName: input.eventName,
      serviceName: input.serviceName,
      type: input.type,
      provider: input.provider,
      scope: input.scope,
      startDate: input.startDate,
      endDate: input.endDate,
      expectedDirection: input.expectedDirection,
      expectedCost: input.expectedCost,
      expectedImpact: input.expectedImpact,
      expectedServices: input.expectedServices,
      criticality: input.criticality,
      eventImpact: input.eventImpact,
      confidence: input.confidence,
      owner: input.owner,
      comments: input.comments,
      linkedPredictiveAnomaly: input.linkedPredictiveAnomaly,
      marked: input.marked,
    })

    return this.coerceEventRow(row)
  }

  @Mutation(() => EventEntity, { name: 'updateEvent', nullable: true })
  async updateEvent(
    @CurrentUser() user: CurrentUserInterface,
    @Args('input', { type: () => UpdateEventInput }) input: UpdateEventInput,
  ) {
    const row = await this.eventsService.updateEvent(input.id, user.orgId, {
      orgId: user.orgId,
      eventId: input.eventId,
      eventName: input.eventName,
      serviceName: input.serviceName,
      type: input.type,
      provider: input.provider,
      scope: input.scope,
      startDate: input.startDate,
      endDate: input.endDate,
      expectedDirection: input.expectedDirection,
      expectedCost: input.expectedCost,
      expectedImpact: input.expectedImpact,
      expectedServices: input.expectedServices,
      criticality: input.criticality,
      eventImpact: input.eventImpact,
      confidence: input.confidence,
      owner: input.owner,
      comments: input.comments,
      linkedPredictiveAnomaly: input.linkedPredictiveAnomaly,
      marked: input.marked,
    })

    return row ? this.coerceEventRow(row) : null
  }

  @Mutation(() => Boolean, { name: 'deleteEvent' })
  async deleteEvent(
    @CurrentUser() user: CurrentUserInterface,
    @Args('id', { type: () => Int }) id: number,
  ) {
    return this.eventsService.deleteEvent(id, user.orgId)
  }

  @Query(() => EventListWithCountsEntity, { name: 'eventsWithCounts' })
  async getEventsWithCounts(
    @CurrentUser() user: CurrentUserInterface,
    @Args('filter', { type: () => EventsFilterInput, nullable: true })
    filter?: EventsFilterInput,
  ) {
    const [rows, counts] = await Promise.all([
      this.eventsService.getEvents({
        orgId: user.orgId,
        fromDate: filter?.fromDate,
        toDate: filter?.toDate,
        eventName: filter?.eventName,
        serviceName: filter?.serviceName,
        provider: filter?.provider,
        type: filter?.type,
      }),
      this.eventsService.getEventCounts({
        orgId: user.orgId,
        fromDate: filter?.fromDate,
        toDate: filter?.toDate,
        eventName: filter?.eventName,
        serviceName: filter?.serviceName,
        provider: filter?.provider,
        type: filter?.type,
      }),
    ])

    const normalizedRows = rows.map((row) => this.coerceEventRow(row))
    const linkedIds = this.collectLinkedPredictiveAnomalyIds(normalizedRows)
    const unlinkedAnomalies = await this.getUnlinkedCurrentMonthAnomalies(
      user.orgId,
      linkedIds,
    )
    const unlinkedWithCriticality = unlinkedAnomalies.map((anomaly) => {
      const criticality = this.computePredictiveCriticality(anomaly)
      const expectedImpact = this.computePredictiveExpectedImpact(anomaly)
      return {
        ...anomaly,
        criticality,
        anomalyName: this.computePredictiveAnomalyName(anomaly, criticality),
        confidenceScore: this.computePredictiveConfidenceScore(anomaly),
        expectedImpact,
        expectedImpactPercent: this.computePredictiveExpectedImpactPercent(
          anomaly,
          expectedImpact,
        ),
      }
    })
    const currentMonthAnomalies =
      await this.getCurrentMonthPredictiveAnomalies(user.orgId)
    const currentMonthWithCriticality = currentMonthAnomalies.map(
      (anomaly) => {
        const criticality = this.computePredictiveCriticality(anomaly)
        const expectedImpact = this.computePredictiveExpectedImpact(anomaly)
        return {
          ...anomaly,
          criticality,
          anomalyName: this.computePredictiveAnomalyName(anomaly, criticality),
          confidenceScore: this.computePredictiveConfidenceScore(anomaly),
          expectedImpact,
          expectedImpactPercent: this.computePredictiveExpectedImpactPercent(
            anomaly,
            expectedImpact,
          ),
        }
      },
    )
    const anomalyLinks = this.buildPredictiveAnomalyLinks(normalizedRows)
    const predictiveAnomaliesWithEvents =
      this.attachLinkedEventsToAnomalies(
        currentMonthWithCriticality,
        anomalyLinks,
      )
    const linkedAnomaliesCount = predictiveAnomaliesWithEvents.filter(
      (anomaly) => anomaly.isLinked,
    ).length

    return {
      items: await this.attachPredictiveAnomalies(rows, user.orgId),
      unlinkedPredictiveAnomaliesCurrentMonth: unlinkedWithCriticality,
      unlinkedPredictiveAnomaliesCount: unlinkedWithCriticality.length,
      predictiveAnomaliesCurrentMonth: predictiveAnomaliesWithEvents,
      linkedPredictiveAnomaliesCount: linkedAnomaliesCount,
      totalCount: counts.totalCount,
      markedCount: counts.markedCount,
    }
  }

  @Query(() => [EventCountByWeekEntity], { name: 'eventCountByWeek' })
  async getEventCountByWeek(
    @CurrentUser() user: CurrentUserInterface,
    @Args('filter', { type: () => EventsFilterInput, nullable: true })
    filter?: EventsFilterInput,
  ) {
    const dateRange = this.resolveDateRange(filter)
    return this.eventsService.getEventCountByWeek({
      orgId: user.orgId,
      fromDate: dateRange.from,
      toDate: dateRange.to,
      eventName: filter?.eventName,
      serviceName: filter?.serviceName,
      provider: filter?.provider,
      type: filter?.type,
    })
  }

  @Query(() => [EventCountByDateEntity], { name: 'eventCountByDate' })
  async getEventCountByDate(
    @CurrentUser() user: CurrentUserInterface,
    @Args('filter', { type: () => EventsFilterInput, nullable: true })
    filter?: EventsFilterInput,
  ) {
    const dateRange = this.resolveDateRange(filter)
    return this.eventsService.getEventCountByDate({
      orgId: user.orgId,
      fromDate: dateRange.from,
      toDate: dateRange.to,
      eventName: filter?.eventName,
      serviceName: filter?.serviceName,
      provider: filter?.provider,
      type: filter?.type,
    })
  }

  private resolveDateRange(filter?: EventsFilterInput) {
    if (filter?.fromDate || filter?.toDate) {
      return {
        from: filter?.fromDate ?? filter?.toDate,
        to: filter?.toDate ?? filter?.fromDate,
      }
    }

    const currentWeek = DateUtil.getCurrentWeekInfo()
    return {
      from: currentWeek.startDate,
      to: currentWeek.endDate,
    }
  }

  private coerceEventRow(row: any): EventEntity {
    return {
      ...row,
      eventId: row?.eventId !== null && row?.eventId !== undefined
        ? String(row.eventId)
        : undefined,
      expectedCost:
        row?.expectedCost !== null && row?.expectedCost !== undefined
          ? String(row.expectedCost)
          : undefined,
      linkedPredictiveAnomaly: this.coerceLinkedPredictiveAnomaly(
        row?.linkedPredictiveAnomaly,
      ),
    }
  }

  private coerceLinkedPredictiveAnomaly(value: unknown): string[] | undefined {
    if (value === null || value === undefined) return undefined
    if (Array.isArray(value)) return value.map((item) => String(item))
    if (typeof value === 'string') {
      const trimmed = value.trim()
      if (!trimmed) return []
      const normalized =
        trimmed.startsWith('{') && trimmed.endsWith('}')
          ? trimmed.slice(1, -1)
          : trimmed
      return normalized
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => String(item))
    }
    return [String(value)]
  }

  private collectLinkedPredictiveAnomalyIds(rows: EventEntity[]): number[] {
    const ids = new Set<number>()
    for (const row of rows) {
      const items = row.linkedPredictiveAnomaly ?? []
      for (const item of items) {
        const parsed = Number(item)
        if (Number.isFinite(parsed)) ids.add(parsed)
      }
    }
    return Array.from(ids)
  }

  private buildLinkedPredictiveAnomalies(
    row: EventEntity,
    linkedById: Map<number, any>,
  ) {
    const ids = row.linkedPredictiveAnomaly ?? []
    const range = this.getEventWeekRange(row.startDate ?? row.endDate)
    return ids
      .map((item) => {
        const parsed = Number(item)
        return Number.isFinite(parsed) ? linkedById.get(parsed) : undefined
      })
      .filter((anomaly): anomaly is any => Boolean(anomaly))
      .filter((anomaly) => {
        if (!range) return true
        const date = anomaly.date instanceof Date
          ? anomaly.date
          : new Date(anomaly.date)
        return date >= range.start && date <= range.end
      })
  }

  private getEventWeekRange(date?: Date) {
    if (!date) return null
    return {
      start: moment.utc(date).startOf('isoWeek').toDate(),
      end: moment.utc(date).endOf('isoWeek').toDate(),
    }
  }

  private async getUnlinkedCurrentMonthAnomalies(
    orgId: number,
    linkedIds: number[],
  ) {
    const { startDate, endDate } = DateUtil.getCurrentMonthInfo()
    return this.eventsService.getPredictiveTenantAnomaliesForRange(
      orgId,
      startDate,
      endDate,
      linkedIds,
    )
  }

  private async getCurrentMonthPredictiveAnomalies(orgId: number) {
    const { startDate, endDate } = DateUtil.getCurrentMonthInfo()
    return this.eventsService.getPredictiveTenantAnomaliesForRange(
      orgId,
      startDate,
      endDate,
      [],
    )
  }

  private buildPredictiveAnomalyLinks(rows: EventEntity[]) {
    const links = new Map<number, EventEntity[]>()
    for (const row of rows) {
      const items = row.linkedPredictiveAnomaly ?? []
      for (const item of items) {
        const parsed = Number(item)
        if (!Number.isFinite(parsed)) continue
        const existing = links.get(parsed) ?? []
        existing.push(row)
        links.set(parsed, existing)
      }
    }
    return links
  }

  private attachLinkedEventsToAnomalies(
    anomalies: any[],
    anomalyLinks: Map<number, EventEntity[]>,
  ) {
    return anomalies.map((anomaly) => {
      const linkedEvents = anomalyLinks.get(anomaly.id) ?? []
      return {
        ...anomaly,
        isLinked: linkedEvents.length > 0,
        linkedEvents: linkedEvents.map((event) => ({
          id: event.id,
          eventId: event.eventId,
          eventName: event.eventName,
          serviceName: event.serviceName,
          startDate: event.startDate,
          endDate: event.endDate,
        })),
      }
    })
  }

  private computePredictiveCriticality(anomaly: any): string | null {
    if (!anomaly?.isAnomaly) return null
    const predicted = Number(anomaly.predictedCostInUsd)
    const upper =
      anomaly.upperControlLimit != null
        ? Number(anomaly.upperControlLimit)
        : null
    const lower =
      anomaly.lowerControlLimit != null
        ? Number(anomaly.lowerControlLimit)
        : null
    const avg =
      anomaly.averageInUsd != null ? Number(anomaly.averageInUsd) : null
    const std =
      anomaly.standardDeviation != null
        ? Number(anomaly.standardDeviation)
        : null

    let impact = 0
    if (Number.isFinite(predicted)) {
      if (upper != null && Number.isFinite(upper) && predicted > upper) {
        impact = predicted - upper
      } else if (lower != null && Number.isFinite(lower) && predicted < lower) {
        impact = lower - predicted
      } else if (avg != null && Number.isFinite(avg)) {
        impact = Math.abs(predicted - avg)
      }
    }

    const baseline = upper ?? avg ?? predicted
    const percent =
      baseline && Number.isFinite(baseline) ? impact / baseline : 0
    const z =
      std && avg != null && Number.isFinite(predicted) && std !== 0
        ? Math.abs((predicted - avg) / std)
        : 0

    if (z >= 4 || percent >= 1 || impact >= 50000) return 'critical'
    if (z >= 3 || percent >= 0.5 || impact >= 20000) return 'high'
    if (z >= 2 || percent >= 0.2 || impact >= 5000) return 'medium'
    if (impact > 0) return 'low'
    return null
  }

  private computePredictiveAnomalyName(
    anomaly: any,
    criticality?: string | null,
  ): string | null {
    if (!anomaly?.isAnomaly) return null
    const predicted = Number(anomaly.predictedCostInUsd)
    const upper =
      anomaly.upperControlLimit != null
        ? Number(anomaly.upperControlLimit)
        : null
    const lower =
      anomaly.lowerControlLimit != null
        ? Number(anomaly.lowerControlLimit)
        : null

    let direction = 'Drift'
    if (Number.isFinite(predicted)) {
      if (upper != null && Number.isFinite(upper) && predicted > upper) {
        direction = 'Spike'
      } else if (lower != null && Number.isFinite(lower) && predicted < lower) {
        direction = 'Drop'
      }
    }

    if (direction === 'Drift' && anomaly.anomalyType) {
      const normalized = String(anomaly.anomalyType).toLowerCase()
      if (normalized === 'positive') direction = 'Spike'
      if (normalized === 'negative') direction = 'Drop'
    }

    const label =
      criticality === 'critical'
        ? 'Severe'
        : criticality === 'high'
          ? 'High'
          : criticality === 'medium'
            ? 'Moderate'
            : criticality === 'low'
              ? 'Low'
              : null

    return `${label ? `${label} ` : ''}Cost ${direction}`
  }

  private computePredictiveConfidenceScore(anomaly: any): number | null {
    if (!anomaly?.isAnomaly) return null
    const sampleSize =
      anomaly.sampleSize != null ? Number(anomaly.sampleSize) : null
    const std =
      anomaly.standardDeviation != null
        ? Number(anomaly.standardDeviation)
        : null
    const baselineRaw =
      anomaly.averageInUsd != null
        ? Number(anomaly.averageInUsd)
        : anomaly.predictedCostInUsd != null
          ? Number(anomaly.predictedCostInUsd)
          : 0

    const targetSampleSize = 30
    const stdDevCap = Math.max(1, Math.abs(baselineRaw) * 0.2)

    const sampleScore =
      sampleSize !== null && Number.isFinite(sampleSize)
        ? Math.min(sampleSize / targetSampleSize, 1)
        : 0
    const stabilityScore =
      std !== null && Number.isFinite(std)
        ? Math.min(Math.max(1 - std / stdDevCap, 0), 1)
        : 0

    const score = Math.round(
      100 * (0.6 * sampleScore + 0.4 * stabilityScore),
    )
    return Number.isFinite(score) ? score : null
  }

  private computePredictiveExpectedImpact(anomaly: any): number | null {
    if (!anomaly?.isAnomaly) return null
    const predicted = Number(anomaly.predictedCostInUsd)
    if (!Number.isFinite(predicted)) return null
    const upper =
      anomaly.upperControlLimit != null
        ? Number(anomaly.upperControlLimit)
        : null
    const lower =
      anomaly.lowerControlLimit != null
        ? Number(anomaly.lowerControlLimit)
        : null
    const avg =
      anomaly.averageInUsd != null ? Number(anomaly.averageInUsd) : null

    if (upper != null && Number.isFinite(upper) && predicted > upper) {
      return predicted - upper
    }
    if (lower != null && Number.isFinite(lower) && predicted < lower) {
      return lower - predicted
    }
    if (avg != null && Number.isFinite(avg)) {
      return Math.abs(predicted - avg)
    }
    return null
  }

  private computePredictiveExpectedImpactPercent(
    anomaly: any,
    expectedImpact?: number | null,
  ): number | null {
    if (!anomaly?.isAnomaly) return null
    const impact =
      expectedImpact != null
        ? Number(expectedImpact)
        : this.computePredictiveExpectedImpact(anomaly)
    if (!Number.isFinite(impact)) return null
    const upper =
      anomaly.upperControlLimit != null
        ? Number(anomaly.upperControlLimit)
        : null
    const lower =
      anomaly.lowerControlLimit != null
        ? Number(anomaly.lowerControlLimit)
        : null
    const avg =
      anomaly.averageInUsd != null ? Number(anomaly.averageInUsd) : null
    const predicted = Number(anomaly.predictedCostInUsd)

    let baseline = avg
    if (upper != null && Number.isFinite(upper) && predicted > upper) {
      baseline = upper
    } else if (lower != null && Number.isFinite(lower) && predicted < lower) {
      baseline = lower
    }

    if (!baseline || !Number.isFinite(baseline)) return null
    return (impact / baseline) * 100
  }

  private async attachPredictiveAnomalies(rows: any[], orgId: number) {
    const normalizedRows = rows.map((row) => this.coerceEventRow(row))
    const linkedIds = this.collectLinkedPredictiveAnomalyIds(normalizedRows)
    const linkedAnomalies =
      await this.eventsService.getPredictiveTenantAnomaliesByIds(
        orgId,
        linkedIds,
      )
    const linkedWithCriticality = linkedAnomalies.map((anomaly) => {
      const criticality = this.computePredictiveCriticality(anomaly)
      const expectedImpact = this.computePredictiveExpectedImpact(anomaly)
      return {
        ...anomaly,
        criticality,
        anomalyName: this.computePredictiveAnomalyName(anomaly, criticality),
        confidenceScore: this.computePredictiveConfidenceScore(anomaly),
        expectedImpact,
        expectedImpactPercent: this.computePredictiveExpectedImpactPercent(
          anomaly,
          expectedImpact,
        ),
      }
    })

    const linkedById = new Map(
      linkedWithCriticality.map((anomaly) => [anomaly.id, anomaly]),
    )

    return normalizedRows.map((row) => {
      const linkedForEvent = this.buildLinkedPredictiveAnomalies(
        row,
        linkedById,
      )
      return {
        ...row,
        linkedPredictiveAnomalies: linkedForEvent,
      }
    })
  }
}
