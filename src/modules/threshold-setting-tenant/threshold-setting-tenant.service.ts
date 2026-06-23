import _ from 'lodash'
import moment from 'moment'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { PrismaService } from '@modules/prisma/prisma.service'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Prisma, ThresholdSettingTenant } from '@prisma/client'
import { ThresholdSettingTenantComponentDto } from './dto/threshold-setting-tenant-component.dto'
import { CreateThresholdSettingTenantInput } from './dto/create-threshold-setting-tenant.input'
import { CreateThresholdSettingTenantOutput } from './dto/create-threshold-setting-tenant.output'
import { ThresholdSettingEntity } from './entities/threshold-setting.entity'
import { ThresholdType } from '@common/enums/threshold-type.enum'
import { DEFAULT_SETTING_ORG_ID } from '@common/constants/threshold.constant'
import { ThresholdSettingOverview } from './dto/threshold-overview.dto'
import { DataSeed } from '@common/constants/data-threshold-seed.constant'
import {
  SERVICE_CATEGORIES_MAP,
  SERVICE_GROUPS,
  getVariantFromCategory,
  getServiceDisplayName,
} from '@common/constants/service-categories-map.constant'
import { ServiceThresholdSettingsEntity } from './entities/service-threshold-settings.entity'
import { SaveThresholdByServiceInput } from './dto/save-threshold-by-service.input'
import {
  AvailableServicesEntity,
  ServiceInfoEntity,
  ServiceGroupEntity,
  GroupedServicesEntity,
} from './entities/available-services.entity'

@Injectable()
export class ThresholdSettingTenantService {
  private logger = new Logger(this.constructor.name)
  constructor(private readonly prisma: PrismaService) {}

  async save(
    user: CurrentUserInterface,
    input: CreateThresholdSettingTenantInput,
  ): Promise<CreateThresholdSettingTenantOutput> {
    await this.saveSetting(user, input)
    await this.saveSettingTag(user, input)

    return {
      message: 'Updated Setting Tenant successfully!',
    }
  }

  async saveSetting(
    user: CurrentUserInterface,
    input: CreateThresholdSettingTenantInput,
  ) {
    try {
      const { orgId } = user
      const { type } = input
      const oldComponents = await this.findManyByOrgId(
        orgId,
        type as ThresholdType,
      )
      if (oldComponents.length) {
        await this.updateSetting(user, input, oldComponents)
      } else {
        await this.addSetting(user, input)
      }
    } catch (error) {
      throw new Error('Failed to save Setting Tenant')
    }
  }

  async saveSettingTag(
    user: CurrentUserInterface,
    input: CreateThresholdSettingTenantInput,
  ) {
    try {
      const { tags, type } = input
      const { orgId } = user
      const oldTags = await this.findManyTagsByOrgId(
        orgId,
        type as ThresholdType,
      )

      if (tags?.length) {
        const oldTagValues = oldTags.map((item) => item.value)
        const newTags = tags.filter((tag) => {
          return !oldTagValues.includes(tag)
        })

        if (newTags.length || !oldTags.length) {
          const data: Prisma.ThresholdSettingTenantTagCreateManyInput[] =
            tags.map((tag) => {
              return {
                type: type as ThresholdType,
                orgId,
                value: tag,
              }
            })

          await this.prisma.connectMasterDB().$transaction([
            this.prisma.thresholdSettingTenantTag.deleteMany({
              where: {
                orgId,
                type,
              },
            }),
            this.prisma.thresholdSettingTenantTag.createMany({
              data,
            }),
          ])
        }
      } else {
        if (oldTags.length) {
          await this.prisma.thresholdSettingTenantTag.deleteMany({
            where: {
              orgId,
              type,
            },
          })
        }
      }
    } catch (error) {
      throw new Error('Failed to save Setting Tags')
    }
  }

  async findManyByOrgId(
    orgId: number,
    type: ThresholdType,
  ): Promise<ThresholdSettingTenant[]> {
    const settings = await this.prisma.thresholdSettingTenant.findMany({
      where: {
        orgId: orgId,
        status: true,
        type,
      },
      include: {
        thresholdCategory: true,
        thresholdResource: true,
      },
    })
    const data = []
    settings.forEach((setting) => {
      if (setting.thresholdCategory.status) {
        if (setting.thresholdResource.status) {
          if (setting.status) {
            data.push(setting)
          }
        }
      }
    })
    return data
  }

  async findManyTagsByOrgId(orgId: number, type: ThresholdType) {
    const tags = await this.prisma.thresholdSettingTenantTag.findMany({
      where: {
        orgId: orgId,
        type,
      },
    })
    return tags
  }

  async updateSetting(
    user: CurrentUserInterface,
    { components, type }: CreateThresholdSettingTenantInput,
    oldComponents: ThresholdSettingTenant[],
  ) {
    try {
      const { orgId, id: userId } = user
      if (components.length) {
        const mapOldComponent = {}
        oldComponents.forEach((oldComponent) => {
          mapOldComponent[oldComponent.thresholdResourceId] = oldComponent
        })

        const validComponents = await this.validComponent(components)
        const newComponents = []
        const updateComponents = []
        validComponents.forEach((component) => {
          if (mapOldComponent[component.thresholdResourceId]) {
            updateComponents.push({ ...component, updatedBy: userId })
          } else {
            newComponents.push({
              ...component,
              orgId: orgId,
              updatedBy: userId,
              type,
            })
          }
        })
        if (newComponents.length) {
          await this.prisma.thresholdSettingTenant.createMany({
            data: newComponents,
            skipDuplicates: true,
          })
        }

        if (updateComponents.length) {
          const promiseAll = []
          updateComponents.forEach((component) => {
            const item = mapOldComponent[component.thresholdResourceId]
            const update = this.prisma.thresholdSettingTenant.update({
              where: {
                id: item.id,
              },
              data: component,
            })
            promiseAll.push(update)
          })

          await Promise.all(promiseAll)
        }
      }
    } catch (error) {
      this.logger.error(error)
    }
  }

  async addSetting(
    user: CurrentUserInterface,
    { components, type }: CreateThresholdSettingTenantInput,
  ) {
    try {
      const { orgId, id } = user
      if (components.length) {
        const validComponents = await this.validComponent(components)
        const newComponents = []
        validComponents.forEach((component) => {
          newComponents.push({
            ...component,
            orgId: orgId,
            updatedBy: id,
            type,
          })
        })

        if (newComponents.length) {
          await this.prisma.thresholdSettingTenant.createMany({
            data: newComponents,
          })
        }
      }
    } catch (error) {
      this.logger.error(error)
    }
  }

  async validComponent(
    components: ThresholdSettingTenantComponentDto[],
  ): Promise<Prisma.ThresholdSettingTenantCreateManyInput[]> {
    try {
      const arrComponent = []
      const resources = await this.prisma.thresholdResource.findMany({
        where: {
          status: true,
          thresholdCategory: {
            status: true,
          },
        },
      })

      const settings = await this.prisma.thresholdSettingTenant.findMany({
        where: {
          orgId: DEFAULT_SETTING_ORG_ID,
        },
      })
      const mappingSettingResources = {}
      settings.forEach((item) => {
        mappingSettingResources[item.thresholdResourceId] = item
      })

      if (resources.length) {
        resources.forEach((item) => {
          const component = components.find(
            (component) =>
              component.thresholdResourceId === item.id &&
              component.thresholdCategoryId === item.thresholdCategoryId,
          )
          if (component) {
            const defaultComponent =
              mappingSettingResources[component.thresholdResourceId]
            arrComponent.push({
              ...component,
              rangeMin: defaultComponent.rangeMin,
              rangeMax: defaultComponent.rangeMax,
            })
          }
        })
      }

      return arrComponent
    } catch (error) {
      this.logger.error(error)
      return []
    }
  }

  async getDefaultSetting(
    type: ThresholdType,
  ): Promise<ThresholdSettingTenant[]> {
    return this.findManyByOrgId(DEFAULT_SETTING_ORG_ID, type)
  }

  async getSetting(
    user: CurrentUserInterface,
    type: ThresholdType,
  ): Promise<ThresholdSettingEntity> {
    const { orgId } = user
    let { setting } = await this.getSettingByOrgId(orgId, type)
    const { config_default } = DataSeed
    setting = setting
      .filter(
        (item) => item.display && config_default[item.thresholdResource.type],
      )
      .map((item) => {
        item.defaultValue = config_default[item.thresholdResource.type].value
        return item
      })
    const tags = await this.findManyTagsByOrgId(orgId, type)
    return {
      setting,
      tags: tags.map((item) => item.value),
    }
  }

  async getSettingByOrgId(
    orgId: number,
    type: ThresholdType,
  ): Promise<ThresholdSettingEntity> {
    const orgSetting = await this.findManyByOrgId(orgId, type)
    const defaultSetting = await this.getDefaultSetting(type)
    if (orgSetting.length !== defaultSetting.length) {
      const orgSettingMap = {}
      orgSetting.forEach((item) => {
        orgSettingMap[item.thresholdResourceId] = item
      })
      defaultSetting.forEach((item) => {
        if (!orgSettingMap?.[item.thresholdResourceId]) {
          orgSetting.push(item)
        }
      })
    }

    return {
      setting: orgSetting,
    }
  }

  async getOverview(
    user: CurrentUserInterface,
  ): Promise<ThresholdSettingOverview> {
    const { orgId } = user
    const { setting: thresholdIdle }: ThresholdSettingEntity =
      await this.getSettingByOrgId(orgId, ThresholdType.Idle)

    const groupByCategory = _.groupBy(
      thresholdIdle,
      (item: ThresholdSettingTenant) => item.thresholdCategoryId,
    )
    const category: number = Object.keys(groupByCategory).length

    const sortByUpdated = _.orderBy(
      thresholdIdle,
      (item) => item.updatedAt,
      'desc',
    )
    const lastUpdated = sortByUpdated[0].updatedAt
    const total = thresholdIdle.length
    const userCustomised = thresholdIdle.filter(
      (item) => item.orgId === orgId,
    ).length

    return {
      category,
      lastUpdated: moment(lastUpdated).toISOString(),
      total,
      userCustomised,
    }
  }

  /**
   * Get threshold settings grouped by service (NEW SERVICE-BASED API)
   */
  async getSettingByService(
    user: CurrentUserInterface,
    service: string,
  ): Promise<ServiceThresholdSettingsEntity> {
    const { orgId } = user

    // Get category names for this service
    const categoryNames = SERVICE_CATEGORIES_MAP[service]
    if (!categoryNames || categoryNames.length === 0) {
      throw new BadRequestException(
        `Invalid service: ${service}. Valid services: ${Object.keys(SERVICE_CATEGORIES_MAP).join(', ')}`,
      )
    }

    // Single SQL query - get everything at once (org settings + defaults)
    const query = Prisma.sql`
      WITH org_settings AS (
        SELECT 
          tst.id,
          tst."orgId",
          tst."thresholdCategoryId",
          tst."thresholdResourceId",
          tst.value,
          tst.unit,
          tst."rangeMin",
          tst."rangeMax",
          tc.type as category_name,
          tc.period,
          tr.type as resource_name,
          tr.position
        FROM cloud_provider_driver.threshold_setting_tenant tst
        JOIN cloud_provider_driver.threshold_category tc ON tc.id = tst."thresholdCategoryId"
        JOIN cloud_provider_driver.threshold_resource tr ON tr.id = tst."thresholdResourceId"
        WHERE tc.type = ANY(${categoryNames})
          AND tst."orgId" = ${orgId}
          AND tst.status = true
          AND tc.status = true
          AND tr.status = true
      ),
      default_settings AS (
        SELECT 
          tst.id,
          tst."orgId",
          tst."thresholdCategoryId",
          tst."thresholdResourceId",
          tst.value,
          tst.unit,
          tst."rangeMin",
          tst."rangeMax",
          tc.type as category_name,
          tc.period,
          tr.type as resource_name,
          tr.position
        FROM cloud_provider_driver.threshold_setting_tenant tst
        JOIN cloud_provider_driver.threshold_category tc ON tc.id = tst."thresholdCategoryId"
        JOIN cloud_provider_driver.threshold_resource tr ON tr.id = tst."thresholdResourceId"
        WHERE tc.type = ANY(${categoryNames})
          AND tst."orgId" = ${DEFAULT_SETTING_ORG_ID}
          AND tst.status = true
          AND tc.status = true
          AND tr.status = true
      )
      SELECT * FROM org_settings
      UNION ALL
      SELECT ds.* 
      FROM default_settings ds
      WHERE NOT EXISTS (
        SELECT 1 FROM org_settings os 
        WHERE os."thresholdCategoryId" = ds."thresholdCategoryId"
          AND os."thresholdResourceId" = ds."thresholdResourceId"
      )
      ORDER BY category_name, position
    `

    const results = await this.prisma.$queryRaw<any[]>(query)

    // Group by variant
    const grouped: ServiceThresholdSettingsEntity = {
      service,
      idle: [],
      underutilized: [],
      purchasePlanning: [],
      other: [],
    }

    // First pass: collect all categories and resources
    const allCategories = new Set<string>()
    const resourcesByCategory: Map<string, Set<string>> = new Map()
    results.forEach((row) => {
      allCategories.add(row.category_name)
      if (!resourcesByCategory.has(row.category_name)) {
        resourcesByCategory.set(row.category_name, new Set())
      }
      resourcesByCategory.get(row.category_name).add(row.resource_name)
    })

    results.forEach((row) => {
      const variant = getVariantFromCategory(row.category_name)
      const categoryResources = resourcesByCategory.get(row.category_name)
      const prefixes = ['IDLE_', 'UNDERUTILIZED_', 'PURCHASE_PLANNING_']
      
      // Filter 1: Skip non-prefixed categories if prefixed version exists
      // e.g., Skip AZ_APP_SERVICE if IDLE_AZ_APP_SERVICE exists (for idle variant)
      const isNonPrefixedCategory = !prefixes.some(p => row.category_name.startsWith(p))
      if (isNonPrefixedCategory) {
        const prefixForVariant = variant === 'idle' ? 'IDLE_' : 
                                  variant === 'underutilized' ? 'UNDERUTILIZED_' : 
                                  variant === 'purchasePlanning' ? 'PURCHASE_PLANNING_' : null
        if (prefixForVariant) {
          const prefixedCategoryExists = allCategories.has(prefixForVariant + row.category_name)
          if (prefixedCategoryExists) {
            return // Skip non-prefixed category when prefixed one exists
          }
        }
      }
      
      // Filter 2: For prefixed categories, skip generic resources if prefixed version exists
      for (const prefix of prefixes) {
        if (row.category_name.startsWith(prefix)) {
          if (!row.resource_name.startsWith(prefix)) {
            const metricPart = row.resource_name.split('_').slice(-2).join('_')
            const hasPrefixedVersion = Array.from(categoryResources).some(
              r => r.startsWith(prefix) && r.endsWith(metricPart)
            )
            if (hasPrefixedVersion) {
              return // Skip generic resource when prefixed version exists
            }
          }
          break
        }
      }
 
      const setting = {
        id: row.id,
        thresholdCategoryId: row.thresholdCategoryId,
        thresholdResourceId: row.thresholdResourceId,
        categoryName: row.category_name,
        resourceName: row.resource_name,
        resourceLabel: this.getResourceLabel(row.resource_name),
        value: Number(row.value),
        unit: row.unit,
        period: row.period,
        rangeMin: row.rangeMin ? Number(row.rangeMin) : 0,
        rangeMax: row.rangeMax ? Number(row.rangeMax) : 100,
        position: row.position,
      }

      if (variant === 'idle') {
        grouped.idle.push(setting)
      } else if (variant === 'underutilized') {
        grouped.underutilized.push(setting)
      } else if (variant === 'purchasePlanning') {
        grouped.purchasePlanning.push(setting)
      } else {
        grouped.other.push(setting)
      }
    })

    return grouped
  }

  /**
   * Save threshold settings by service (NEW SERVICE-BASED API)
   */
  async saveByService(
    user: CurrentUserInterface,
    input: SaveThresholdByServiceInput,
  ): Promise<boolean> {
    const { orgId, id: userId } = user
    const { service, settings, tags } = input

    // Validate service exists
    const categoryNames = SERVICE_CATEGORIES_MAP[service]
    if (!categoryNames || categoryNames.length === 0) {
      throw new BadRequestException(
        `Invalid service: ${service}. Valid services: ${Object.keys(SERVICE_CATEGORIES_MAP).join(', ')}`,
      )
    }

    // Process each setting
    for (const setting of settings) {
      // Get category info to determine type
      const category = await this.prisma.thresholdCategory.findUnique({
        where: { id: setting.thresholdCategoryId },
      })

      if (!category) {
        throw new BadRequestException(
          `Invalid category ID: ${setting.thresholdCategoryId}`,
        )
      }

      // Validate category belongs to this service
      if (!categoryNames.includes(category.type)) {
        throw new BadRequestException(
          `Category ${category.type} does not belong to service ${service}`,
        )
      }

      // Get resource to validate
      const resource = await this.prisma.thresholdResource.findUnique({
        where: { id: setting.thresholdResourceId },
      })

      if (!resource) {
        throw new BadRequestException(
          `Invalid resource ID: ${setting.thresholdResourceId}`,
        )
      }

      // Validate resource belongs to category
      if (resource.thresholdCategoryId !== setting.thresholdCategoryId) {
        throw new BadRequestException(
          `Resource ${resource.type} does not belong to category ${category.type}`,
        )
      }

      // Get the correct ThresholdType for this category
      const thresholdType = this.getThresholdTypeForCategory(category.type)

      // Get default setting to get unit and ranges
      const defaultSetting =
        await this.prisma.thresholdSettingTenant.findFirst({
          where: {
            orgId: DEFAULT_SETTING_ORG_ID,
            thresholdCategoryId: setting.thresholdCategoryId,
            thresholdResourceId: setting.thresholdResourceId,
          },
        })

      // Determine unit: use provided value, or fall back to default
      const unitToUse = setting.unit || defaultSetting?.unit || 'percent'

      // Upsert (update if exists, create if doesn't)
      await this.prisma.thresholdSettingTenant.upsert({
        where: {
          orgId_thresholdCategoryId_thresholdResourceId: {
            orgId,
            thresholdCategoryId: setting.thresholdCategoryId,
            thresholdResourceId: setting.thresholdResourceId,
          },
        },
        update: {
          value: setting.value,
          unit: setting.unit || undefined, // Only update unit if provided
          updatedBy: userId,
          updatedAt: new Date(),
        },
        create: {
          orgId,
          thresholdCategoryId: setting.thresholdCategoryId,
          thresholdResourceId: setting.thresholdResourceId,
          value: setting.value,
          unit: unitToUse,
          type: thresholdType,
          status: true,
          display: defaultSetting?.display ?? true,
          rangeMin: defaultSetting?.rangeMin || 0,
          rangeMax: defaultSetting?.rangeMax || 100,
          updatedBy: userId,
        },
      })
    }

    // Handle tags if provided
    if (tags && tags.length > 0) {
      // Get all unique ThresholdTypes for this service
      const thresholdTypesForService = new Set<ThresholdType>()
      for (const categoryName of categoryNames) {
        thresholdTypesForService.add(this.getThresholdTypeForCategory(categoryName))
      }

      // Save tags for each threshold type in this service
      for (const thresholdType of thresholdTypesForService) {
        // Get existing tags for this type
        const existingTags = await this.findManyTagsByOrgId(orgId, thresholdType)
        const existingTagValues = existingTags.map((t) => t.value)

        // Find new tags to add
        const newTags = tags.filter((tag) => !existingTagValues.includes(tag))

        if (newTags.length > 0) {
          const tagData: Prisma.ThresholdSettingTenantTagCreateManyInput[] =
            newTags.map((tag) => ({
              type: thresholdType,
              orgId,
              value: tag,
            }))

          await this.prisma.thresholdSettingTenantTag.createMany({
            data: tagData,
          })
        }
      }
    }

    return true
  }

  /**
   * Get list of all available services (NEW SERVICE-BASED API)
   */
  async getAvailableServices(): Promise<AvailableServicesEntity> {
    const services: ServiceInfoEntity[] = []

    for (const [serviceId, categoryNames] of Object.entries(
      SERVICE_CATEGORIES_MAP,
    )) {
      // Determine which variants this service has
      let hasIdleSettings = false
      let hasUnderutilizedSettings = false
      let hasPurchasePlanningSettings = false

      categoryNames.forEach((categoryName) => {
        const variant = getVariantFromCategory(categoryName)
        if (variant === 'idle') hasIdleSettings = true
        if (variant === 'underutilized') hasUnderutilizedSettings = true
        if (variant === 'purchasePlanning') hasPurchasePlanningSettings = true
      })

      // Create friendly service name
      const serviceName = this.formatServiceName(serviceId)

      services.push({
        serviceId,
        serviceName,
        categories: categoryNames,
        hasIdleSettings,
        hasUnderutilizedSettings,
        hasPurchasePlanningSettings,
      })
    }

    // Sort alphabetically by service name
    services.sort((a, b) => a.serviceName.localeCompare(b.serviceName))

    return { services }
  }

  /**
   * Get list of all available services GROUPED by category (NEW SERVICE-BASED API)
   */
  async getGroupedServices(): Promise<GroupedServicesEntity> {
    const groups: ServiceGroupEntity[] = []

    for (const group of SERVICE_GROUPS) {
      const groupServices: ServiceInfoEntity[] = []

      for (const serviceId of group.services) {
        const categoryNames = SERVICE_CATEGORIES_MAP[serviceId]
        if (!categoryNames || categoryNames.length === 0) continue

        // Determine which variants this service has
        let hasIdleSettings = false
        let hasUnderutilizedSettings = false
        let hasPurchasePlanningSettings = false

        categoryNames.forEach((categoryName) => {
          const variant = getVariantFromCategory(categoryName)
          if (variant === 'idle') hasIdleSettings = true
          if (variant === 'underutilized') hasUnderutilizedSettings = true
          if (variant === 'purchasePlanning') hasPurchasePlanningSettings = true
        })

        // Use display name from constant
        const serviceName = getServiceDisplayName(serviceId)

        groupServices.push({
          serviceId,
          serviceName,
          categories: categoryNames,
          hasIdleSettings,
          hasUnderutilizedSettings,
          hasPurchasePlanningSettings,
        })
      }

      // Only add group if it has services
      if (groupServices.length > 0) {
        groups.push({
          groupId: group.groupId,
          groupName: group.groupName,
          services: groupServices,
        })
      }
    }

    return { groups }
  }

  /**
   * Helper: Format service ID to friendly name
   */
  private formatServiceName(serviceId: string): string {
    const nameMap: Record<string, string> = {
      VM: 'Virtual Machines',
      VOLUME: 'Storage Volumes',
      SNAPSHOT: 'Snapshots',
      NAT_GATEWAY: 'NAT Gateway',
      RDS: 'Relational Databases',
      REDSHIFT: 'Data Warehouse (Redshift)',
      ELASTICACHE: 'Cache (AWS ElastiCache)',
      AZURE_CACHE: 'Cache (Azure Redis)',
      MEMORYSTORE: 'Cache (GCP Memorystore)',
      SYNAPSE_ANALYTICS: 'Azure Synapse Analytics',
      DYNAMO_DB: 'NoSQL Database (DynamoDB)',
      S3: 'Object Storage',
      ECS: 'Container Service (ECS)',
      K8S_NODE: 'Kubernetes Nodes',
      OPENSEARCH: 'OpenSearch / Elasticsearch',
      AZ_APP_SERVICE: 'Azure App Service',
      LOAD_BALANCER: 'Load Balancers',
      AWS_ELASTIC_BEANSTALK: 'AWS Elastic Beanstalk',
      BIGQUERY: 'BigQuery',
      CDN: 'Content Delivery Network',
      ELASTIC_IP: 'Static IP Addresses',
      NETWORK: 'Network Traffic',
      SKU_ANALYSIS: 'SKU Analysis',
      CLOUD_FUNCTION: 'Cloud Functions',
    }

    return nameMap[serviceId] || serviceId
  }

  /**
   * Helper: Get correct ThresholdType from category name
   */
  private getThresholdTypeForCategory(categoryName: string): ThresholdType {
    // Idle patterns
    if (
      categoryName.startsWith('IDLE_') ||
      categoryName === 'NAT_GATEWAY' ||
      categoryName === 'STORAGE' ||
      categoryName === 'NETWORK' ||
      categoryName === 'ELASTIC_IP' ||
      categoryName === 'SNAPSHOT' ||
      categoryName === 'COMPUTE'
    ) {
      return ThresholdType.Idle
    }

    // IdlePaaS patterns
    if (
      categoryName === 'RDS' ||
      categoryName === 'DYNAMO_DB' ||
      categoryName === 'S3' ||
      categoryName === 'CDN' ||
      categoryName === 'LOAD_BALANCER' ||
      categoryName === 'AZ_APP_SERVICE'
    ) {
      return ThresholdType.IdlePaaS
    }

    // UnderutilizedIaaS patterns
    if (
      categoryName.startsWith('UNDERUTILIZED_') &&
      (categoryName.includes('VM') ||
        categoryName.includes('VOLUME') ||
        categoryName.includes('NAT_GATEWAY') ||
        categoryName.includes('ECS') ||
        categoryName.includes('K8S_NODE'))
    ) {
      return ThresholdType.UnderutilizedIaaS
    }

    // UnderutilizedPaaS patterns
    if (categoryName.startsWith('UNDERUTILIZED_')) {
      return ThresholdType.UnderutilizedPaaS
    }

    // PurchasePlanning patterns
    if (categoryName.startsWith('PURCHASE_PLANNING_')) {
      return ThresholdType.PurchasePlanning
    }

    // BigQuery
    if (categoryName.startsWith('BIGQUERY_')) {
      return ThresholdType.BigQuery
    }

    // AzureAppService
    if (categoryName.includes('AZ_APP_SERVICE')) {
      return ThresholdType.AzureAppService
    }

    // Default fallback
    this.logger.warn(
      `Unknown category type mapping for: ${categoryName}, defaulting to Idle`,
    )
    return ThresholdType.Idle
  }

  private getResourceLabel(resourceName: string): string {
    if (!resourceName) return ''

    // Remove common prefixes
    let label = resourceName
      .replace(/^IDLE_/, '')
      .replace(/^UNDERUTILIZED_/, '')
      .replace(/^PURCHASE_PLANNING_/, '')

    // Remove cloud provider and service prefixes
    label = label
      .replace(/^AWS_/, '')
      .replace(/^AZURE_/, '')
      .replace(/^AZ_/, '')
      .replace(/^GCP_/, '')
      .replace(/^ELASTIC_BEANSTALK_/, '')
      .replace(/^EC2_/, '')
      .replace(/^RDS_/, '')
      .replace(/^EKS_/, '')
      .replace(/^NAT_GATEWAY_/, '')
      .replace(/^APP_SERVICE_/, '')
      .replace(/^COMPUTE_ENGINE_/, '')
      .replace(/^CLOUD_SQL_/, '')
      .replace(/^GKE_/, '')
      .replace(/^VM_/, '')
      .replace(/^SQL_/, '')
      .replace(/^AKS_/, '')

    // Keep only the metric part (drop service tokens), typically the last 1-2 segments
    const parts = label.split('_')
    let metricParts: string[]
    if (parts.length === 1) {
      metricParts = parts
    } else if (parts.length >= 2 && parts[parts.length - 2] === 'SERVICE') {
      // e.g., APP_SERVICE_AGE -> keep only AGE
      metricParts = [parts[parts.length - 1]]
    } else {
      // e.g., APP_SERVICE_CPU_UTILIZATION -> keep CPU_UTILIZATION
      metricParts = parts.slice(-2)
    }

    // Convert to title case with spaces
    label = metricParts
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')

    return label
  }
}
