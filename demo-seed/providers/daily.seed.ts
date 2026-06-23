import { RESOURCE_CATEGORY_IDS } from '../../src/common/constants/data-seed.constant'
import { PrismaClient, PerformanceMetricsTypeEnum } from '@prisma/client'
import { DEMO_ADMIN_ID, DEMO_ORG_ID } from '../helper/integration.helper'
import { ResourceTypeEnum } from '../../src/common/enums/resource-types.enum'
import { CostDailyCreateManyInput } from '../../src/@generated/prisma-nestjs-graphql/cost-daily/cost-daily-create-many.input'

const moment = require('moment')
const _ = require('lodash')
const prisma = new PrismaClient()

const METRIC_TYPE = {
  CPU_UTILIZATION: 'CpuUtilizationMetrics',
  MEMORY_USAGE: 'MemoryUsageMetrics',
  NETWORK_IN: 'NetworkInMetrics',
  NETWORK_OUT: 'NetworkOutMetrics',
  DISK_READ_OPS: 'DiskReadOpsMetrics',
  DISK_WRITE_OPS: 'DiskWriteOpsMetrics',
  DISK_READ_BYTES: 'DiskReadBytesMetrics',
  DISK_WRITE_BYTES: 'DiskWriteBytesMetrics',
  VOLUME_READ_BYTES: 'VolumeReadBytesMetrics',
  VOLUME_WRITE_BYTES: 'VolumeWriteBytesMetrics',
  LOAD_BALANCER_PUBLIC_TRAFFIC_IN: 'LoadBalancerPublicTrafficIn',
  LOAD_BALANCER_PUBLIC_TRAFFIC_OUT: 'LoadBalancerPublicTrafficOut',
}

const metricInstance = [
  'CPU_UTILIZATION',
  'MEMORY_USAGE',
  'NETWORK_IN',
  'NETWORK_OUT',
  'DISK_READ_OPS',
  'DISK_WRITE_OPS',
  'DISK_READ_BYTES',
  'DISK_WRITE_BYTES',
]

const metricVolume = ['VOLUME_READ_BYTES', 'VOLUME_WRITE_BYTES']

const metricLoadBalancer = [
  'LOAD_BALANCER_PUBLIC_TRAFFIC_IN',
  'LOAD_BALANCER_PUBLIC_TRAFFIC_OUT',
]

async function main() {
  const integrations = await prisma.integration.findMany({
    where: {
      orgId: DEMO_ORG_ID,
      userId: DEMO_ADMIN_ID,
    },
  })
  if (integrations.length) {
    for (let i = 0; i < integrations.length; i++) {
      const integration = integrations[i]
      await dailyCost(integration)
      await dailyMetric(integration)
    }
  } else {
    throw new Error('Dont exist integration accounts in DEMO tenant')
  }
}

async function dailyCost(integration) {
  const resourceData = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integrationId: integration.id,
      },
    },
  })

  if (resourceData.length) {
    for (let i = 0; i < resourceData.length; i++) {
      const resource = resourceData[i]
      // daily cost
      const date = moment(new Date()).format('YYYY-MM-DD 00:00:00')
      const amount = amountRandom()
      const option: CostDailyCreateManyInput = {
        cloudId: resource.cloudId,
        jobInfoId: resource.jobInfoId,
        startDate: moment(date).utc().toDate(),
        endDate: moment(date).utc().toDate(),
        amount: amount,
        amountInUsd: amount,
        currencyUnit: 'USD',
      }
      await prisma.costDaily.create({
        data: option,
      })
    }
    console.log(`Cost daily for ${integration.provider}`)
  }
}

function randomData(from, to, float = true) {
  return +_.random(from, to, float).toFixed(2)
}

function amountRandom() {
  return randomData(0.5, 70, true)
}

async function dailyMetric(integration) {
  const fakeMetrics = [
    ResourceTypeEnum.CE_INSTANCE,
    ResourceTypeEnum.CE_VOLUME,
    ResourceTypeEnum.CE_LOAD_BALANCER,
  ]

  for (let i = 0; i < fakeMetrics.length; i++) {
    metricResource(integration, fakeMetrics[i])
  }
}

async function metricResource(integration, resourceType) {
  const resourceTypeData = await prisma.resourceType.findMany()
  const mapResourceTypeName = {}
  resourceTypeData.forEach((item) => {
    mapResourceTypeName[item.name] = item
  })

  const resourceData = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integrationId: integration.id,
        resourceType: {
          is: {
            name: resourceType,
          },
        },
      },
    },
  })

  const jobs = await prisma.jobInfo.findMany({
    where: {
      integrationId: integration.id,
      integration: {
        orgId: DEMO_ORG_ID,
      },
      resourceType: {
        is: {
          categoryId: {
            equals: RESOURCE_CATEGORY_IDS.METRICS,
          },
        },
      },
    },
    include: {
      resourceType: true,
    },
  })
  const mapJobResourceTypeId = {}
  jobs.forEach((item) => {
    mapJobResourceTypeId[item.resourceTypeId] = item
  })

  let metricsType = []
  if (resourceType == ResourceTypeEnum.CE_INSTANCE) {
    metricsType = metricInstance
  } else if (resourceType == ResourceTypeEnum.CE_VOLUME) {
    metricsType = metricVolume
  } else if (resourceType == ResourceTypeEnum.CE_LOAD_BALANCER) {
    metricsType = metricLoadBalancer
  }

  if (resourceData.length) {
    const metricHourly = 1 * 24
    for (let i = 0; i < resourceData.length; i++) {
      const dataInsert = []
      const resource = resourceData[i]
      // hourly metrics
      for (let j = 0; j < metricHourly; j++) {
        const date = moment(new Date()).subtract(j, 'hours')

        for (let k = 0; k < metricsType.length; k++) {
          const type = metricsType[k]
          const jobId =
            mapJobResourceTypeId[mapResourceTypeName[METRIC_TYPE[type]].id].id
          const option = {
            cloudId: resource.cloudId,
            jobInfoId: jobId,
            type,
            datetime: moment(date).utc().toDate(),
            regionId: resource.regionId,
            avgValue: getAvgValue(type),
            minValue: getMinValue(type),
            maxValue: getMaxValue(type),
            unit: getUnit(type),
          }
          dataInsert.push(option)
        }
      }

      await aggregateMetric(dataInsert)
      await prisma.resourceMetricsHourly.createMany({
        data: dataInsert,
      })
      console.log(`Metrics for ${resource.cloudId}`)
    }
    console.log(`Daily metrics for ${integration.provider}`)
  }
}

async function aggregateMetric(dataHourly) {
  const dataAggregatedDaily: any[] =
    metricService.aggregateHourlyDataToDaily(dataHourly)
  await prisma.resourceMetricsDaily.createMany({
    data: dataAggregatedDaily,
    skipDuplicates: true,
  })

  const dataAggregatedWeekly: any[] =
    metricService.aggregateHourlyDataToWeekly(dataHourly)
  await prisma.resourceMetricsWeekly.createMany({
    data: dataAggregatedWeekly,
    skipDuplicates: true,
  })

  const dataAggregatedMonthly: any[] =
    metricService.aggregateHourlyDataToMonthly(dataHourly)
  await prisma.resourceMetricsMonthly.createMany({
    data: dataAggregatedMonthly,
    skipDuplicates: true,
  })
}

const metricService = {
  aggregateHourlyDataToDaily: function (dataHourly) {
    const res: {} = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime)
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${i.type}-${
        i.jobInfoId
      }`
      if (!(key in res)) {
        res[key] = {
          ...i,
          type: i.type as PerformanceMetricsTypeEnum,
          datetime: datetimeUTC.toDate(),
        }
        counter[key] = 1
      } else {
        if (i.maxValue) {
          res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
        }

        if (i.minValue) {
          res[key].minValue = Math.min(res[key].minValue, i.minValue)
        }

        if (i.avgValue) {
          // Revert to total avg Value -> add new avg value -> calculate avg with the new total
          res[key].avgValue =
            (res[key].avgValue * counter[key] + i.avgValue) / (counter[key] + 1)
        }

        if (i.totalValue) {
          res[key].totalValue += i.totalValue
        }

        counter[key] += 1
      }
    }
    return Object.values(res)
  },

  aggregateHourlyDataToWeekly: function (dataHourly) {
    const res = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime).weekday(1)
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${i.type}-${
        i.jobInfoId
      }`
      if (!(key in res)) {
        res[key] = {
          ...i,
          type: i.type as PerformanceMetricsTypeEnum,
          datetime: datetimeUTC.toDate(),
        }
        counter[key] = 1
      } else {
        if (i.maxValue) {
          res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
        }

        if (i.minValue) {
          res[key].minValue = Math.min(res[key].minValue, i.minValue)
        }

        if (i.avgValue) {
          // Revert to total avg Value -> add new avg value -> calculate avg with the new total
          res[key].avgValue =
            (res[key].avgValue * counter[key] + i.avgValue) / (counter[key] + 1)
        }

        if (i.totalValue) {
          res[key].totalValue += i.totalValue
        }

        counter[key] += 1
      }
    }
    return Object.values(res)
  },

  aggregateHourlyDataToMonthly: function (dataHourly) {
    const res = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime).startOf('month')
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.YM)}-${i.cloudId}-${i.type}-${
        i.jobInfoId
      }`
      if (!(key in res)) {
        res[key] = {
          ...i,
          type: i.type as PerformanceMetricsTypeEnum,
          datetime: datetimeUTC.toDate(),
        }
        counter[key] = 1
      } else {
        if (i.maxValue) {
          res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
        }

        if (i.minValue) {
          res[key].minValue = Math.min(res[key].minValue, i.minValue)
        }

        if (i.avgValue) {
          // Revert to total avg Value -> add new avg value -> calculate avg with the new total
          res[key].avgValue =
            (res[key].avgValue * counter[key] + i.avgValue) / (counter[key] + 1)
        }

        if (i.totalValue) {
          res[key].totalValue += i.totalValue
        }

        counter[key] += 1
      }
    }
    return Object.values(res)
  },
}

function getAvgValue(metricsType) {
  switch (metricsType) {
    case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
      return randomData(10, 25, true)
    case PerformanceMetricsTypeEnum.NETWORK_IN:
    case PerformanceMetricsTypeEnum.NETWORK_OUT:
    case PerformanceMetricsTypeEnum.MEMORY_USAGE:
    case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
    case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
    case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
    case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
      return randomData(10000, 25000, true)
    case PerformanceMetricsTypeEnum.DISK_READ_OPS:
    case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
      return randomData(1000, 9000, true)
    default:
      return 'n/a'
  }
}

function getMinValue(metricsType) {
  switch (metricsType) {
    case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
      return randomData(1, 9, true)
    case PerformanceMetricsTypeEnum.NETWORK_IN:
    case PerformanceMetricsTypeEnum.NETWORK_OUT:
    case PerformanceMetricsTypeEnum.MEMORY_USAGE:
    case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
    case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
    case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
    case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
      return randomData(1000, 9000, true)
    case PerformanceMetricsTypeEnum.DISK_READ_OPS:
    case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
      return randomData(1000, 9000, true)
    default:
      return 'n/a'
  }
}

function getMaxValue(metricsType) {
  switch (metricsType) {
    case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
      return randomData(25, 50, true)
    case PerformanceMetricsTypeEnum.NETWORK_IN:
    case PerformanceMetricsTypeEnum.NETWORK_OUT:
    case PerformanceMetricsTypeEnum.MEMORY_USAGE:
    case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
    case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
    case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
    case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
      return randomData(25000, 50000, true)
    case PerformanceMetricsTypeEnum.DISK_READ_OPS:
    case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
      return randomData(25000, 50000, true)
    default:
      return 'n/a'
  }
}

function getUnit(metricsType) {
  switch (metricsType) {
    case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
      return 'percent'
    case PerformanceMetricsTypeEnum.NETWORK_IN:
    case PerformanceMetricsTypeEnum.NETWORK_OUT:
    case PerformanceMetricsTypeEnum.MEMORY_USAGE:
    case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
    case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
    case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
    case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
    case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
      return 'bytes'
    case PerformanceMetricsTypeEnum.DISK_READ_OPS:
    case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
      return 'operations'
    default:
      return 'n/a'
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
