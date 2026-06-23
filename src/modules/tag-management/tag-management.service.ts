import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ClickHouseService } from '@modules/clickhouse/clickhouse.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { Condition, TagType } from '@prisma/client'
import { TagManagementInventoryInput } from './dto/tag-management-inventory.input'
import { UpsertTagManagementDictionaryInput } from './dto/upsert-tag-management-dictionary.input'
import { UpsertTagManagementPolicyInput } from './dto/upsert-tag-management-policy.input'
import {
  TagManagementCanonicalTagEntity,
  TagManagementDimensionCoverageEntity,
  TagManagementEnforcementEntity,
  TagManagementInsightEntity,
  TagManagementInventoryRowEntity,
  TagManagementInventoryView,
  TagManagementIssueEntity,
  TagManagementMetricEntity,
  TagManagementOverviewEntity,
  TagManagementPolicyRuleEntity,
  TagManagementPolicySummaryEntity,
} from './entities/tag-management.entity'

interface InventorySchema {
  tableName: string
  resourceIdColumn: string
  accountColumn?: string
  providerColumn?: string
  regionColumn?: string
  serviceColumn?: string
  lastSeenColumn?: string
  tagColumns: string[]
}

interface InventoryRow {
  resourceId: string
  accountId: string
  provider?: string
  region?: string
  service?: string
  lastSeen?: string
  rawTagPayloads: string[]
}

const CANONICAL_DIMENSIONS = [
  'Application',
  'Environment',
  'CostCenter',
  'BusinessOwner',
  'Project',
] as const

const DIMENSION_ALIASES: Record<string, string[]> = {
  Application: ['application', 'app', 'service', 'workload'],
  Environment: ['environment', 'env', 'subenv', 'stage'],
  CostCenter: ['costcenter', 'cost_center', 'cost-centre', 'costcentre'],
  BusinessOwner: ['businessowner', 'business_owner', 'owner', 'productowner', 'serviceowner'],
  Project: ['project', 'projectname', 'project_id', 'projectid'],
}

const DEFAULT_INVENTORY_TABLE_SCAN_LIMIT = 12
const DEFAULT_INVENTORY_FETCH_CONCURRENCY = 4

@Injectable()
export class TagManagementService {
  private readonly logger = new Logger(TagManagementService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly clickhouseService: ClickHouseService,
  ) {}

  async overview(user: CurrentUserInterface, sampleLimit = 10000): Promise<TagManagementOverviewEntity> {
    const rows = await this.collectInventoryRows(this.parseOrgId(user), sampleLimit)
    const policySummary = await this.policySummary(user)

    const totalResources = rows.length
    const resourcesWithAnyTags = rows.filter((row) => Object.keys(this.extractTagsFromRow(row)).length > 0).length
    const policyCompliantResources = rows.filter((row) => this.isPolicyCompliant(row, policySummary.requiredTags)).length

    const metrics: TagManagementMetricEntity[] = [
      { label: 'Tag Coverage', value: totalResources > 0 ? this.toPct(resourcesWithAnyTags / totalResources) : 0 },
      { label: 'Policy Compliance', value: totalResources > 0 ? this.toPct(policyCompliantResources / totalResources) : 0 },
      { label: 'Untagged Resources', value: totalResources - resourcesWithAnyTags },
      { label: 'Tag Violations', value: totalResources - policyCompliantResources },
    ]

    return {
      metrics,
      dimensionCoverage: this.buildDimensionCoverage(rows),
      priorityIssues: this.buildPriorityIssues(rows),
      topMissingRequiredTags: this.buildTopMissingRequiredTags(rows),
      topPolicyViolations: this.buildTopPolicyViolations(rows),
      accountsWithMostTagIssues: this.buildAccountsWithMostTagIssues(rows),
    }
  }

  async inventory(user: CurrentUserInterface, input: TagManagementInventoryInput): Promise<TagManagementInventoryRowEntity[]> {
    const rows = await this.collectInventoryRows(this.parseOrgId(user), input.limit || 200)
    const policySummary = await this.policySummary(user)
    const search = String(input.search || '').trim().toLowerCase()

    const mapped = rows.map((row) => this.toInventoryEntity(row, policySummary.requiredTags))
    const filteredByView = mapped.filter((row) => {
      switch (input.view || TagManagementInventoryView.FULL) {
        case TagManagementInventoryView.UNTAGGED:
          return row.tagCount === 0 || row.missingTags.length > 0
        case TagManagementInventoryView.VIOLATIONS:
          return row.violationType != null || row.compliance !== 'COMPLIANT'
        default:
          return true
      }
    })

    return filteredByView.filter((row) => {
      if (!search) return true
      return [row.resourceId, row.provider, row.account, row.region, row.service]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(search))
    })
  }

  async dictionary(user: CurrentUserInterface): Promise<TagManagementCanonicalTagEntity[]> {
    const orgId = this.parseOrgId(user)
    const [tags, conditions] = await Promise.all([
      this.prisma.tag.findMany({
        where: {
          orgId,
          isDeleted: false,
          type: { in: [TagType.USER_DEFINE, TagType.ACCOUNT] },
        },
        orderBy: [{ key: 'asc' }, { value: 'asc' }],
      }),
      this.prisma.organizationTagCondition.findMany({ where: { orgId }, include: { Tag: true } }),
    ])

    const requiredKeys = new Set(conditions.flatMap((condition) => condition.Tag.map((tag) => this.normalizeKey(tag.key))))
    const ownerByKey = new Map<string, string>()
    for (const condition of conditions) {
      for (const tag of condition.Tag) {
        const key = this.normalizeKey(tag.key)
        if (!ownerByKey.has(key)) ownerByKey.set(key, condition.name)
      }
    }

    const grouped = new Map<string, { key: string; values: Set<string>; description?: string }>()
    for (const tag of tags) {
      const normalized = this.normalizeKey(tag.key)
      const existing = grouped.get(normalized) || {
        key: tag.key,
        values: new Set<string>(),
        description: tag.organizationTagConditionId ? `Governed by ${ownerByKey.get(normalized) || 'policy'}` : undefined,
      }
      if (tag.value) existing.values.add(tag.value)
      grouped.set(normalized, existing)
    }

    return Array.from(grouped.entries()).map(([normalized, item]) => ({
      canonicalTag: item.key,
      description: item.description || null,
      required: requiredKeys.has(normalized),
      allowedValues: Array.from(item.values).slice(0, 25),
      owner: ownerByKey.get(normalized) || null,
      status: 'ACTIVE',
    }))
  }

  async upsertDictionaryTag(
    user: CurrentUserInterface,
    input: UpsertTagManagementDictionaryInput,
  ): Promise<TagManagementCanonicalTagEntity> {
    const orgId = this.parseOrgId(user)
    const key = input.canonicalTag.trim()
    const allowedValues = Array.from(new Set((input.allowedValues || []).map((value) => String(value).trim()).filter(Boolean)))

    await this.prisma.$transaction(async (tx) => {
      await tx.tag.updateMany({
        where: { orgId, isDeleted: false, key },
        data: { isDeleted: true },
      })

      const createValues = allowedValues.length > 0 ? allowedValues : ['']
      for (const value of createValues) {
        await tx.tag.upsert({
          where: {
            UQ_Tag_OrgId_Provider_Type_Key_Value: {
              orgId,
              provider: null,
              type: TagType.USER_DEFINE,
              key,
              value,
            },
          },
          create: {
            orgId,
            provider: null,
            type: TagType.USER_DEFINE,
            key,
            value,
            isDeleted: false,
          },
          update: { isDeleted: false },
        })
      }
    })

    const dictionary = await this.dictionary(user)
    const updated = dictionary.find((item) => this.normalizeKey(item.canonicalTag) === this.normalizeKey(key))
    if (!updated) {
      return {
        canonicalTag: key,
        description: input.description || null,
        required: Boolean(input.required),
        allowedValues,
        owner: input.owner || null,
        status: input.status || 'ACTIVE',
      }
    }
    return {
      ...updated,
      description: input.description || updated.description || null,
      owner: input.owner || updated.owner || null,
      required: Boolean(input.required) || updated.required,
      status: input.status || updated.status,
    }
  }

  async policySummary(user: CurrentUserInterface): Promise<TagManagementPolicySummaryEntity> {
    const orgId = this.parseOrgId(user)
    const conditions = await this.prisma.organizationTagCondition.findMany({
      where: { orgId },
      include: { Tag: true },
      orderBy: { id: 'asc' },
    })

    const activeCondition = conditions[0] || null
    const tagMap = new Map<string, Set<string>>()
    for (const condition of conditions) {
      for (const tag of condition.Tag) {
        const key = this.normalizeKey(tag.key)
        const values = tagMap.get(key) || new Set<string>()
        if (tag.value) values.add(tag.value)
        tagMap.set(key, values)
      }
    }

    const requiredTags: TagManagementPolicyRuleEntity[] = Array.from(tagMap.entries()).map(([key, values]) => ({
      tag: key,
      required: true,
      allowedValues: Array.from(values).slice(0, 25),
      enforcement: 'BLOCK',
    }))

    return {
      activePolicyName: activeCondition?.name || null,
      version: activeCondition ? `v${activeCondition.id}` : 'v1',
      status: activeCondition ? 'ACTIVE' : 'DRAFT',
      lastUpdated: null,
      requiredTags,
      enforcementMatrix: this.defaultEnforcementMatrix(),
    }
  }

  async upsertPolicy(user: CurrentUserInterface, input: UpsertTagManagementPolicyInput): Promise<TagManagementPolicySummaryEntity> {
    const orgId = this.parseOrgId(user)
    const name = input.name.trim()

    await this.prisma.$transaction(async (tx) => {
      const tagIds: number[] = []
      for (const rule of input.requiredTags) {
        const key = rule.tag.trim()
        const allowedValues = Array.from(new Set((rule.allowedValues || []).map((value) => String(value).trim()).filter(Boolean)))
        const createValues = allowedValues.length > 0 ? allowedValues : ['']

        for (const value of createValues) {
          const tag = await tx.tag.upsert({
            where: {
              UQ_Tag_OrgId_Provider_Type_Key_Value: {
                orgId,
                provider: null,
                type: TagType.USER_DEFINE,
                key,
                value,
              },
            },
            create: {
              orgId,
              provider: null,
              type: TagType.USER_DEFINE,
              key,
              value,
              isDeleted: false,
            },
            update: { isDeleted: false },
          })
          tagIds.push(tag.id)
        }
      }

      const existing = await tx.organizationTagCondition.findUnique({
        where: { orgId_name: { orgId, name } },
        include: { Tag: { select: { id: true } } },
      })

      if (!existing) {
        await tx.organizationTagCondition.create({
          data: {
            orgId,
            name,
            description: input.description || `Tag governance policy ${name}`,
            condition: Condition.SOME,
            Tag: { connect: tagIds.map((id) => ({ id })) },
          },
        })
      } else {
        await tx.organizationTagCondition.update({
          where: { id: existing.id },
          data: {
            description: input.description || existing.name,
            condition: Condition.SOME,
            Tag: {
              disconnect: existing.Tag.map((tag) => ({ id: tag.id })),
              connect: tagIds.map((id) => ({ id })),
            },
          },
        })
      }
    })

    return this.policySummary(user)
  }

  private async collectInventoryRows(orgId: number, sampleLimit: number): Promise<InventoryRow[]> {
    const tableSchemas = await this.resolveInventorySchemas(orgId)
    if (tableSchemas.length === 0) return []

    const perTableLimit = Math.max(100, Math.floor(sampleLimit / tableSchemas.length))
    const fetchConcurrency = this.getInventoryFetchConcurrency()
    const results: InventoryRow[] = []

    for (let index = 0; index < tableSchemas.length; index += fetchConcurrency) {
      const batch = tableSchemas.slice(index, index + fetchConcurrency)
      const batchResults = await Promise.all(batch.map((schema) => this.fetchInventoryRows(schema, perTableLimit)))
      results.push(...batchResults.flat())
    }

    return results
  }

  private async resolveInventorySchemas(orgId: number): Promise<InventorySchema[]> {
    const database = process.env.CLICKHOUSE_DATABASE || 'default'
    const tableScanLimit = this.getInventoryTableScanLimit()
    const tables = (await this.clickhouseService.query(
      `
        SELECT name
        FROM system.tables
        WHERE database = {database:String}
          AND (name = {baseTable:String} OR match(name, {providerPattern:String}))
        ORDER BY name
        LIMIT {tableLimit:UInt32}
      `,
      {
        database,
        baseTable: `${orgId}_inventory`,
        providerPattern: `^${orgId}_[a-z0-9_]+_inventory$`,
        tableLimit: tableScanLimit,
      },
    )) as Array<{ name: string }>

    if (tables.length === 0) return []

    const tableNames = tables.map((table) => table.name)
    const columns = (await this.clickhouseService.query(
      `
        SELECT table, name
        FROM system.columns
        WHERE database = {database:String}
          AND has({tables:Array(String)}, table)
        ORDER BY table, position
      `,
      {
        database,
        tables: tableNames,
      },
    )) as Array<{ table: string; name: string }>

    const columnsByTable = new Map<string, string[]>()
    for (const column of columns) {
      const existing = columnsByTable.get(column.table) || []
      existing.push(column.name)
      columnsByTable.set(column.table, existing)
    }

    const schemas: InventorySchema[] = []
    for (const table of tables) {
      const tableColumns = columnsByTable.get(table.name) || []
      const byNormalized = new Map(tableColumns.map((column) => [this.normalizeKey(column), column]))
      const resourceIdColumn = this.pickColumn(byNormalized, ['resource_id', 'resourceid', 'cloud_id', 'id'])
      if (!resourceIdColumn) continue
      const tagColumns = this.pickColumns(byNormalized, ['tags', 'labels', 'effective_tags'])
      if (tagColumns.length === 0) continue

      schemas.push({
        tableName: table.name,
        resourceIdColumn,
        accountColumn: this.pickColumn(byNormalized, ['account_id', 'subscription_id', 'project_id', 'integration_id', 'account']),
        providerColumn: this.pickColumn(byNormalized, ['provider', 'cloud_provider']),
        regionColumn: this.pickColumn(byNormalized, ['region', 'location', 'zone']),
        serviceColumn: this.pickColumn(byNormalized, ['service', 'service_name', 'resource_type', 'type']),
        lastSeenColumn: this.pickColumn(byNormalized, ['last_seen', 'lastseen', 'updated_at', 'date']),
        tagColumns,
      })
    }

    return schemas
  }

  private getInventoryTableScanLimit(): number {
    return this.parsePositiveInt(process.env.TAG_MANAGEMENT_INVENTORY_TABLE_SCAN_LIMIT, DEFAULT_INVENTORY_TABLE_SCAN_LIMIT)
  }

  private getInventoryFetchConcurrency(): number {
    return this.parsePositiveInt(process.env.TAG_MANAGEMENT_INVENTORY_FETCH_CONCURRENCY, DEFAULT_INVENTORY_FETCH_CONCURRENCY)
  }

  private parsePositiveInt(value: string | undefined, fallback: number): number {
    const parsed = Number.parseInt(String(value || ''), 10)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
  }

  private async fetchInventoryRows(schema: InventorySchema, limit: number): Promise<InventoryRow[]> {
    const selectParts = [
      `${this.wrapIdentifier(schema.resourceIdColumn)} AS resource_id`,
      schema.accountColumn ? `toString(${this.wrapIdentifier(schema.accountColumn)}) AS account_id` : `'' AS account_id`,
      schema.providerColumn ? `toString(${this.wrapIdentifier(schema.providerColumn)}) AS provider` : `'' AS provider`,
      schema.regionColumn ? `toString(${this.wrapIdentifier(schema.regionColumn)}) AS region` : `'' AS region`,
      schema.serviceColumn ? `toString(${this.wrapIdentifier(schema.serviceColumn)}) AS service` : `'' AS service`,
      schema.lastSeenColumn ? `toString(${this.wrapIdentifier(schema.lastSeenColumn)}) AS last_seen` : `'' AS last_seen`,
      ...schema.tagColumns.map((column, index) => `toJSONString(${this.wrapIdentifier(column)}) AS tag_payload_${index}`),
    ]

    const query = `SELECT ${selectParts.join(', ')} FROM ${this.wrapIdentifier(schema.tableName)} LIMIT ${limit}`
    const rows = await this.clickhouseService.query(query)
    return (rows as Array<Record<string, unknown>>).map((row) => ({
      resourceId: String(row.resource_id || ''),
      accountId: String(row.account_id || ''),
      provider: String(row.provider || '') || undefined,
      region: String(row.region || '') || undefined,
      service: String(row.service || '') || undefined,
      lastSeen: String(row.last_seen || '') || undefined,
      rawTagPayloads: schema.tagColumns.map((_, index) => String(row[`tag_payload_${index}`] || '')),
    }))
  }

  private toInventoryEntity(row: InventoryRow, rules: TagManagementPolicyRuleEntity[]): TagManagementInventoryRowEntity {
    const tags = this.extractTagsFromRow(row)
    const missingTags = rules
      .filter((rule) => !this.matchesDimension(tags, rule.tag))
      .map((rule) => rule.tag)
    const violationType = missingTags.length > 0 ? 'MISSING_REQUIRED_TAG' : null
    const severity = missingTags.length > 2 ? 'HIGH' : missingTags.length > 0 ? 'MEDIUM' : null

    return {
      resourceId: row.resourceId,
      provider: row.provider || null,
      account: row.accountId || null,
      region: row.region || null,
      service: row.service || null,
      tagCount: Object.keys(tags).length,
      compliance: missingTags.length > 0 ? 'NON_COMPLIANT' : Object.keys(tags).length > 0 ? 'COMPLIANT' : 'UNTAGGED',
      lastSeen: row.lastSeen || null,
      missingTags,
      suggestedTags: missingTags,
      violationType,
      currentValue: null,
      expectedValue: missingTags.length > 0 ? missingTags.join(', ') : null,
      severity,
    }
  }

  private extractTagsFromRow(row: InventoryRow): Record<string, string> {
    const result: Record<string, string> = {}
    for (const payload of row.rawTagPayloads) {
      Object.assign(result, this.parseTagPayload(payload))
    }
    return result
  }

  private parseTagPayload(payload: string): Record<string, string> {
    if (!payload) return {}
    const trimmed = payload.trim()
    if (!trimmed || trimmed === 'null' || trimmed === '{}' || trimmed === '[]') return {}
    try {
      return this.flattenTags(JSON.parse(trimmed))
    } catch {
      return {}
    }
  }

  private flattenTags(value: unknown): Record<string, string> {
    if (!value || typeof value !== 'object') return {}
    if (Array.isArray(value)) {
      return value.reduce<Record<string, string>>((acc, item) => {
        if (item && typeof item === 'object' && 'key' in item && 'value' in item) {
          const key = String((item as any).key || '').trim()
          const itemValue = String((item as any).value || '').trim()
          if (key) acc[key] = itemValue
        }
        return acc
      }, {})
    }

    return Object.entries(value as Record<string, unknown>).reduce<Record<string, string>>((acc, [key, itemValue]) => {
      if (itemValue == null) return acc
      acc[key] = typeof itemValue === 'string' ? itemValue : JSON.stringify(itemValue)
      return acc
    }, {})
  }

  private buildDimensionCoverage(rows: InventoryRow[]): TagManagementDimensionCoverageEntity[] {
    return CANONICAL_DIMENSIONS.map((dimension) => {
      const present = rows.filter((row) => this.matchesDimension(this.extractTagsFromRow(row), dimension)).length
      return {
        key: dimension,
        present,
        total: rows.length,
        coveragePct: rows.length > 0 ? this.toPct(present / rows.length) : 0,
      }
    })
  }

  private buildPriorityIssues(rows: InventoryRow[]): TagManagementIssueEntity[] {
    return this.buildTopMissingRequiredTags(rows).map((issue) => ({
      issue: `Missing ${issue.label}`,
      resources: issue.count,
      severity: issue.count > 100 ? 'HIGH' : issue.count > 25 ? 'MEDIUM' : 'LOW',
      action: 'REMEDIATE',
    }))
  }

  private buildTopMissingRequiredTags(rows: InventoryRow[]): TagManagementInsightEntity[] {
    return this.buildDimensionCoverage(rows)
      .map((item) => ({ label: item.key, count: Math.max(item.total - item.present, 0) }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }

  private buildTopPolicyViolations(rows: InventoryRow[]): TagManagementInsightEntity[] {
    return this.buildTopMissingRequiredTags(rows)
  }

  private buildAccountsWithMostTagIssues(rows: InventoryRow[]): TagManagementInsightEntity[] {
    const counts = new Map<string, number>()
    for (const row of rows) {
      const tags = this.extractTagsFromRow(row)
      const missingCount = CANONICAL_DIMENSIONS.reduce((total, dimension) => total + (this.matchesDimension(tags, dimension) ? 0 : 1), 0)
      const accountKey = row.accountId || 'Unknown'
      counts.set(accountKey, (counts.get(accountKey) || 0) + missingCount)
    }
    return Array.from(counts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }

  private isPolicyCompliant(row: InventoryRow, rules: TagManagementPolicyRuleEntity[]): boolean {
    const tags = this.extractTagsFromRow(row)
    return rules.every((rule) => this.matchesDimension(tags, rule.tag))
  }

  private matchesDimension(tags: Record<string, string>, dimension: string): boolean {
    const aliases = DIMENSION_ALIASES[dimension] || [this.normalizeKey(dimension)]
    return Object.keys(tags).some((key) => aliases.includes(this.normalizeKey(key)))
  }

  private defaultEnforcementMatrix(): TagManagementEnforcementEntity[] {
    return [
      { violationType: 'Missing Required', ciAction: 'BLOCK' },
      { violationType: 'Invalid Value', ciAction: 'BLOCK' },
      { violationType: 'Unknown Tag', ciAction: 'WARN' },
      { violationType: 'Deprecated Tag', ciAction: 'WARN' },
      { violationType: 'Alias Key', ciAction: 'AUTOFIX' },
    ]
  }

  private parseOrgId(user: CurrentUserInterface): number {
    const orgId = Number(user?.orgId)
    if (!Number.isFinite(orgId)) throw new BadRequestException('Invalid organization id')
    return orgId
  }

  private normalizeKey(value: string): string {
    return String(value || '').replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
  }

  private toPct(value: number): number {
    return Math.round(value * 10000) / 100
  }

  private wrapIdentifier(identifier: string): string {
    return `\`${identifier.replace(/`/g, '')}\``
  }

  private pickColumn(byNormalized: Map<string, string>, candidates: string[]): string | undefined {
    for (const candidate of candidates) {
      const value = byNormalized.get(this.normalizeKey(candidate))
      if (value) return value
    }
    return undefined
  }

  private pickColumns(byNormalized: Map<string, string>, candidates: string[]): string[] {
    const columns: string[] = []
    for (const candidate of candidates) {
      const value = byNormalized.get(this.normalizeKey(candidate))
      if (value && !columns.includes(value)) columns.push(value)
    }
    return columns
  }
}
