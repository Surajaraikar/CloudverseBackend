import { PrismaClient } from '@prisma/client'
import { DataSeed } from '../../src/common/constants/data-seed.constant'
const prisma = new PrismaClient()

async function main() {
  const { resourceCategories, resourceTypes, utilizationCharts } = DataSeed
  const a = await prisma.resourceCategory.createMany({
    data: resourceCategories,
    skipDuplicates: true,
  })
  console.log(`Resource Categories --> ${JSON.stringify(a)}`)

  const b = await prisma.resourceType.createMany({
    data: resourceTypes,
    skipDuplicates: true,
  })
  console.log(`Resource Types --> ${JSON.stringify(b)}`)

  await getUtilizationChart(utilizationCharts)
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

      console.log(
        `Utilization Chart updated --> id: ${id} - ${chart.provider}-${chart.chart}`,
      )
    }
  }

  const createdData = await prisma.utilizationChart.createMany({
    data: utilChartCreate,
    skipDuplicates: true,
  })
  console.log(`Utilization Chart Created --> ${JSON.stringify(createdData)}`)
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
