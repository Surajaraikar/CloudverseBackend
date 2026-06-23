import _ from 'lodash'
import { Logger } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { CloudProvider } from '../src/@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { regionMappings } from '../src/common/constants/data-region-mapping-seed.constant'
import { DataSeed } from '../src/common/constants/data-seed.constant'
import { DataSeed as DataThresholdSeed } from '../src/common/constants/data-threshold-seed.constant'
import { ResourceDrilldownSeed } from '../src/common/constants/resource-drilldown-seed.constant'
const prisma = new PrismaClient()

async function main() {
  const { resourceCategories, resourceTypes, utilizationCharts } = DataSeed

  const a = await prisma.resourceCategory.createMany({
    data: resourceCategories,
    skipDuplicates: true,
  })

  const b = await prisma.resourceType.createMany({
    data: resourceTypes,
    skipDuplicates: true,
  })

  await getUtilizationChart(utilizationCharts)

  const dataRegionsMapping = regionMappings.map((regionMapping) => {
    const { Region, ID, City, Country, Provider } = regionMapping
    return {
      name: Region,
      regionId: ID,
      city: City,
      country: Country,
      provider: CloudProvider[Provider as keyof typeof CloudProvider],
    }
  })

  const c = await prisma.regionMapping.createMany({
    data: dataRegionsMapping,
    skipDuplicates: true,
  })

  Logger.log(`Resource Categories --> ${JSON.stringify(a)}`)
  Logger.log(`Resource Types --> ${JSON.stringify(b)}`)
  Logger.log(`Region Mapping --> ${JSON.stringify(c)}`)

  await syncThresholdSettingTenantSeed()
  await syncResourceDrilldownSeed()
}

async function syncThresholdSettingTenantSeed() {
  const { categories, resources } = DataThresholdSeed
  const a = await prisma.thresholdCategory.createMany({
    data: categories,
    skipDuplicates: true,
  })
  Logger.log(`Threshold Categories --> ${JSON.stringify(a)}`)

  const b = await prisma.thresholdResource.createMany({
    data: resources,
    skipDuplicates: true,
  })
  Logger.log(`Threshold Resource --> ${JSON.stringify(b)}`)

  // save default config
  await saveDefaultConfig()
  await saveThresholdMapping()
}

async function saveDefaultConfig() {
  const { config_default } = DataThresholdSeed
  const resources = await prisma.thresholdResource.findMany({
    where: {},
    include: {
      thresholdCategory: true,
    },
  })
  const configs = []
  resources.forEach((item) => {
    if (config_default[item.type]) {
      const config = config_default[item.type]
      config.thresholdCategoryId = item.thresholdCategory.id
      config.thresholdResourceId = item.id
      configs.push(config)
    }
  })
  const result = await prisma.thresholdSettingTenant.createMany({
    data: configs,
    skipDuplicates: true,
  })

  Logger.log(`Threshold Setting Tenant --> ${JSON.stringify(result)}`)
}

async function saveThresholdMapping() {
  const { mapping } = DataThresholdSeed
  const thresholdCategories = await prisma.thresholdCategory.findMany({
    where: {},
  })
  const resourceNames = []
  thresholdCategories.forEach((item) => {
    if (mapping[item.type]) {
      mapping[item.type].forEach((resourceType) => {
        resourceNames.push(resourceType)
      })
    }
  })

  const mappings = []
  if (resourceNames.length) {
    const resourceTypes = await prisma.resourceType.findMany({
      where: {
        name: {
          in: resourceNames,
        },
      },
    })
    const objResourceType = {}
    resourceTypes.forEach((item) => {
      objResourceType[item.name] = item
    })

    thresholdCategories.forEach((item) => {
      if (mapping[item.type]) {
        mapping[item.type].forEach((resourceName) => {
          if (objResourceType[resourceName]) {
            const map = {
              thresholdCategoryId: item.id,
              resourceTypeId: objResourceType[resourceName].id,
            }
            mappings.push(map)
          }
        })
      }
    })
  }

  const result = await prisma.thresholdMapping.createMany({
    data: mappings,
    skipDuplicates: true,
  })
  Logger.log(`Threshold Mapping --> ${JSON.stringify(result)}`)
}

async function getUtilizationChart(utilizationCharts) {
  const resourceType = await prisma.resourceType.findMany()
  const mapResourceTypeId = {}
  resourceType.forEach((item) => {
    mapResourceTypeId[item.name] = item.id
  })

  // Utilization chart
  const utilChartCreate = []
  const utilChartUpdate = {}
  const utilChart = await prisma.utilizationChart.findMany()
  if (utilChart.length) {
    const mapUtilChart = {}
    utilChart.forEach((item) => {
      const utilChartKey = `${item.provider}_${item.resourceTypeId}_${item.chart}`
      mapUtilChart[utilChartKey] = item
    })

    utilizationCharts.forEach((item: any) => {
      if (mapResourceTypeId[item.resourceType]) {
        item.resourceTypeId = mapResourceTypeId[item.resourceType]
        delete item.resourceType
        const utilChartKey = `${item.provider}_${item.resourceTypeId}_${item.chart}`
        if (mapUtilChart[utilChartKey]) {
          const existedChart = mapUtilChart[utilChartKey]
          if (
            existedChart?.status != item?.status ||
            existedChart?.sort != item?.sort
          ) {
            utilChartUpdate[mapUtilChart[utilChartKey].id as number] = item
          }
        } else {
          utilChartCreate.push(item)
        }
      } else {
        item.resourceTypeId = 0
      }
    })
  } else {
    utilizationCharts.forEach((item: any) => {
      if (mapResourceTypeId[item.resourceType]) {
        item.resourceTypeId = mapResourceTypeId[item.resourceType]
        delete item.resourceType
      } else {
        item.resourceTypeId = 0
      }
      utilChartCreate.push(item)
    })
  }

  const ids = Object.keys(utilChartUpdate)
  if (ids.length) {
    for (let i = 0; i < ids.length; i++) {
      const id = +ids[i]
      const chart = utilChartUpdate[id]

      await prisma.utilizationChart.update({
        where: { id: id },
        data: chart,
      })

      Logger.log(
        `Utilization Chart updated --> id: ${id} - ${chart.provider}-${chart.chart}`,
      )
    }
  }

  const createdData = await prisma.utilizationChart.createMany({
    data: utilChartCreate,
    skipDuplicates: true,
  })
  Logger.log(`Utilization Chart Created --> ${JSON.stringify(createdData)}`)
}

const syncResourceDrilldownSeed = async () => {
  const logger = new Logger('Data seeding - Resource Drilldown')
  // remove all resource drilldown mappings
  const drilldownMappings = await prisma.resourceDrilldownMapping.deleteMany()
  logger.debug(
    `[✔] Resource Drilldown Mappings --> ${JSON.stringify(drilldownMappings)}`,
  )
  // remove all resource drilldown
  const drilldownDeletionResult = await prisma.resourceDrilldown.deleteMany()
  logger.debug(
    `[✔] Resource Drilldown Deleted --> ${JSON.stringify(
      drilldownDeletionResult,
    )}`,
  )

  // create resource drilldown
  const drilldownCreationData =
    ResourceDrilldownSeed.genResourceDrilldownSeedData()

  const resourceDrilldownCreationPayload =
    await prisma.resourceDrilldown.createMany({
      data: drilldownCreationData,
    })

  logger.debug(
    `Resource Drilldown Creation Payload --> ${JSON.stringify(
      resourceDrilldownCreationPayload,
    )}`,
  )
  const resourceDrilldown = await prisma.resourceDrilldown.findMany()
  logger.debug('[✔] Resource Drilldown created')

  const allResourceTypes = await prisma.resourceType.findMany()
  logger.debug(`Fetched all resource types `)

  const drilldownMappingCreationData =
    ResourceDrilldownSeed.genResourceDrilldownMappingSeedData(
      resourceDrilldown,
      allResourceTypes,
    )

  const resourceDrilldownMapping =
    await prisma.resourceDrilldownMapping.createMany({
      data: drilldownMappingCreationData,
    })
  logger.debug(
    `[✔] Resource Drilldown Mapping created --> ${JSON.stringify(
      resourceDrilldownMapping,
    )}`,
  )
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
