import { PrismaClient, ThresholdType } from '@prisma/client'
import { DataSeed } from '../../src/common/constants/data-threshold-seed.constant'
const prisma = new PrismaClient()

async function main() {
  const { categories, resources } = DataSeed
  const a = await prisma.thresholdCategory.createMany({
    data: categories,
    skipDuplicates: true,
  })
  console.log(`Threshold Categories --> ${JSON.stringify(a)}`)

  const b = await prisma.thresholdResource.createMany({
    data: resources,
    skipDuplicates: true,
  })
  console.log(`Threshold Resource --> ${JSON.stringify(b)}`)

  // save default config
  await saveDefaultConfig()
  await saveThresholdMapping()
  await updateRangeMinMax()
}

async function saveDefaultConfig() {
  const { config_default } = DataSeed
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
      config.type = config.type || ThresholdType.Idle
      configs.push(config)
    }
  })
  const result = await prisma.thresholdSettingTenant.createMany({
    data: configs,
    skipDuplicates: true,
  })

  console.log(`Threshold Setting Tenant --> ${JSON.stringify(result)}`)
}

async function saveThresholdMapping() {
  const { mapping } = DataSeed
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
  console.log(`Threshold Mapping --> ${JSON.stringify(result)}`)
}

async function updateRangeMinMax() {
  const { config_default } = DataSeed
  const thresholds = await prisma.thresholdSettingTenant.findMany({
    where: {},
    include: {
      thresholdResource: true,
    },
  })
  for (let i = 0; i < thresholds.length; i++) {
    const threshold = thresholds[i]
    if (config_default[threshold.thresholdResource.type]) {
      const config = config_default[threshold.thresholdResource.type]
      let data = {
        rangeMin: config.rangeMin,
        rangeMax: config.rangeMax,
        display: config.display,
      }

      if (threshold.orgId == 0) {
        data = config
      }

      console.log(
        `idx: ${i} 
        - Threshold Updating 
        - OrgId: ${threshold.orgId} 
        - ResourceType: ${threshold.thresholdResource.type}
        `,
      )
      await prisma.thresholdSettingTenant.update({
        data,
        where: {
          id: threshold.id,
        },
      })
    }
  }
}

main()
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
