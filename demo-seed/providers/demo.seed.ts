import { v4 as uuid } from 'uuid'
import {
  CloudProvider,
  CloudRecommendationState,
  PerformanceMetricsTypeEnum,
  PrismaClient,
} from '@prisma/client'
import { randomBytes } from 'crypto'
import HelperIntegration, {
  DEMO_ADMIN_ID,
  DEMO_GENERATE_TIME,
  DEMO_ORG_ID,
  RESOURCE_NAME,
} from '../helper/integration.helper'
import { VARIANT_SEED, VARIANT_SEED_ANOTHER } from './variant.seed'
import { RESOURCE_CATEGORY_IDS } from '../../src/common/constants/data-seed.constant'
import { ResourceTypeEnum } from '../../src/common/enums/resource-types.enum'
import { CostTypesEnum } from '../../src/common/enums/cost-types.enum'
import {
  RECOMMENDATION_INSIGHT_SEED,
  RECOMMENDATION_TYPE,
} from './recommendation.seed'
import { IntegrationCreateInput } from '../../src/@generated/prisma-nestjs-graphql/integration/integration-create.input'
import { JobInfoUncheckedCreateInput } from '../../src/@generated/prisma-nestjs-graphql/job-info/job-info-unchecked-create.input'
import { CostDailyUncheckedCreateInput } from '../../src/@generated/prisma-nestjs-graphql/cost-daily/cost-daily-unchecked-create.input'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { Logger } from '@nestjs/common'
// import { CloudTagUtils } from '../../src/utils'
const moment = require('moment')
const _ = require('lodash')
const logger = new Logger('Demo Seed')

const PROVIDER = {
  AWS: {
    regions: HelperIntegration.getRegions('AWS'),
    name: 'AWS',
    asset: 1000,
  },
  GCP: {
    regions: HelperIntegration.getRegions('GCP'),
    name: 'GCP',
    asset: 800,
  },
  // DO: {
  //   regions: HelperIntegration.getRegions('DO'),
  //   name: 'DO',
  //   asset: 400,
  // },
  AZURE: {
    regions: HelperIntegration.getRegions('AZURE'),
    name: 'AZURE',
    asset: 400,
  },
  // ALC: {
  //   regions: HelperIntegration.getRegions('ALC'),
  //   name: 'ALC',
  //   asset: 600,
  // },
  // TCC: {
  //   regions: HelperIntegration.getRegions('TCC'),
  //   name: 'TCC',
  //   asset: 600,
  // },
  // HUAWEI: {
  //   regions: HelperIntegration.getRegions('HUAWEI'),
  //   name: 'HUAWEI',
  //   asset: 400,
  // },
}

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

const STATE_ASSET = ['RUNNING', 'PENDING', 'STOPPED', 'ACTIVE']
const ARRAY_ZONE = ['a', 'b', 'c', 'd', 'e', 'f']
const recentDays = 7 * 24

const prisma = new PrismaClient()

async function main() {
  await changeLabelResource()
  await clearOldDataDemo()
  await createIntegration()
  const integrations = await prisma.integration.findMany({
    where: {
      orgId: DEMO_ORG_ID,
      userId: DEMO_ADMIN_ID,
      provider: {
        in: ['AWS', 'GCP', 'AZURE'],
      },
      isDeleted: false,
    },
  })
  if (integrations.length) {
    for (let i = 0; i < integrations.length; i++) {
      const integration = integrations[i]
      await createJob(integration)
      await generateAssets(integration)
      await pullMetricsHourly(integration)
      await pullCostDaily(integration)
      await aggregateCost(integration)
      await synCostBilling(integration)
      await pullRecommendation(integration)
    }
    console.log('DONEEEEEEEEE')
  } else {
    throw new Error('Dont exist integration accounts in DEMO tenant')
  }
}

async function changeLabelResource() {
  const resourceType = await prisma.resourceType.findFirst({
    where: {
      name: 'DbSQL',
    },
  })
  const label = 'Database for SQL'
  if (resourceType && resourceType.label != label) {
    await prisma.resourceType.update({
      where: {
        id: resourceType.id,
      },
      data: {
        label,
      },
    })
  }
}

async function clearOldDataDemo() {
  const integrations = await prisma.integration.findMany({
    where: {
      orgId: DEMO_ORG_ID,
      userId: DEMO_ADMIN_ID,
    },
  })
  if (integrations.length) {
    for (let i = 0; i < integrations.length; i++) {
      const integration = integrations[i]
      await clearData.deleteRecommendation(integration)
      await clearData.deleteRecommenderInsight(integration)
      await clearData.deleteMetric(integration)
      await clearData.deleteCost(integration)
      await clearData.deleteTag(integration)
      await clearData.deleteProduct(integration)
      await clearData.deleteAsset(integration)
      await clearData.deleteJob(integration)
      await clearData.deleteStatistics(integration)
      await clearData.deleteIntegration(integration)
    }
  }
}

const clearData = {
  deleteStatistics: async (integration) => {
    await prisma.statisticDaily.deleteMany({
      where: {
        integrationId: integration.id,
      },
    })
    logger.log(`Delete Statistic Daily ${integration.id} - ${integration.name}`)
  },
  deleteIntegration: async (integration) => {
    await prisma.integration.delete({
      where: {
        id: integration.id,
      },
    })
    logger.log(`Delete Integration ${integration.id} - ${integration.name}`)
  },
  deleteJob: async (integration) => {
    const jobInfos = await prisma.jobInfo.findMany({
      where: {
        integrationId: integration.id,
        integration: {
          orgId: DEMO_ORG_ID,
        },
      },
    })
    const jobIds = jobInfos.map((jobInfo) => jobInfo.id)
    if (jobIds.length) {
      await prisma.jobInfo.deleteMany({
        where: {
          id: {
            in: jobIds,
          },
        },
      })
      logger.log(`Delete jobs [${integration.name}] - ${jobIds.join(', ')}`)
    }
  },
  deleteMetric: async (integration) => {
    const metricJobInfos = await prisma.jobInfo.findMany({
      where: {
        integrationId: integration.id,
        integration: {
          orgId: DEMO_ORG_ID,
        },
      },
    })
    const jobIds = metricJobInfos.map((jobInfo) => jobInfo.id)
    if (jobIds.length) {
      await prisma.resourceMetricsHourly.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })

      await prisma.resourceMetricsDaily.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })

      await prisma.resourceMetricsWeekly.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })

      await prisma.resourceMetricsMonthly.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })

      logger.log(`Delete Metrics [${integration.name}]`)
    }
  },
  deleteCost: async (integration) => {
    const costJobInfos = await prisma.jobInfo.findMany({
      where: {
        integrationId: integration.id,
        integration: {
          orgId: DEMO_ORG_ID,
        },
      },
    })

    const jobIds = costJobInfos.map((jobInfo) => jobInfo.id)
    if (jobIds.length) {
      await prisma.costDaily.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })

      await prisma.costMonthly.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      await prisma.costMonthlyByDepartment.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      await prisma.costMonthlyByIntegration.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      await prisma.costMonthlyByRegion.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      await prisma.costMonthlyByResourceType.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      await prisma.costMonthlyByZone.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      await prisma.costWeekly.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      logger.log(`Delete Cost [${integration.name}]`)
    }
  },
  deleteAsset: async (integration) => {
    const assetJobInfos = await prisma.jobInfo.findMany({
      where: {
        integrationId: integration.id,
        integration: {
          orgId: DEMO_ORG_ID,
        },
        resourceType: {
          is: {
            category: {
              type: 'CLOUD_RESOURCE',
            },
          },
        },
      },
    })

    const jobIds = assetJobInfos.map((jobInfo) => jobInfo.id)
    if (jobIds.length) {
      await prisma.resourceData.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      logger.log(`Delete Assets [${integration.name}]`)
    }
  },
  deleteRecommendation: async (integration) => {
    const jobs = await prisma.jobInfo.findMany({
      where: {
        integrationId: integration.id,
        integration: {
          orgId: DEMO_ORG_ID,
        },
        resourceType: {
          is: {
            categoryId: {
              equals: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
            },
          },
        },
      },
      include: {
        resourceData: true,
        integration: true,
      },
    })
    const jobIds = jobs.map((jobInfo) => jobInfo.id)
    if (jobIds.length) {
      await prisma.recommendation.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      logger.log(`Delete Recommendation [${integration.name}]`)
    }
  },
  deleteRecommenderInsight: async (integration) => {
    const jobs = await prisma.jobInfo.findMany({
      where: {
        integrationId: integration.id,
        integration: {
          orgId: DEMO_ORG_ID,
        },
        resourceType: {
          is: {
            categoryId: {
              equals: RESOURCE_CATEGORY_IDS.RECOMMENDER_INSIGHT,
            },
          },
        },
      },
      include: {
        resourceData: true,
        integration: true,
      },
    })
    const jobIds = jobs.map((jobInfo) => jobInfo.id)
    if (jobIds.length) {
      await prisma.recommenderInsight.deleteMany({
        where: {
          jobInfoId: {
            in: jobIds,
          },
        },
      })
      logger.log(`Delete Recommender Insight [${integration.name}]`)
    }
  },
  deleteProduct: async (integration) => {
    const products = await prisma.productMapping.findMany({
      where: {
        resourceData: {
          jobInfo: {
            integrationId: integration.id,
            integration: {
              orgId: DEMO_ORG_ID,
            },
          },
        },
      },
    })
    if (products.length > 0) {
      const productIds = products.map((product) => +product.id)
      await prisma.productMapping.deleteMany({
        where: {
          id: {
            in: productIds,
          },
        },
      })
      logger.log(`Delete Product [${integration.name}]`)
    }
  },
  deleteTag: async (integration) => {
    const tags = await prisma.tagMapping.findMany({
      where: {
        resourceData: {
          jobInfo: {
            integrationId: integration.id,
            integration: {
              orgId: DEMO_ORG_ID,
            },
          },
        },
      },
    })
    if (tags.length > 0) {
      const tagIds = tags.map((product) => +product.id)
      await prisma.tagMapping.deleteMany({
        where: {
          id: {
            in: tagIds,
          },
        },
      })
      logger.log(`Delete Tags Mapping [${integration.name}]`)
    }
  },
}

async function createJob(integration) {
  const resourceType = await prisma.resourceType.findMany()
  for (let i = 0; i < resourceType.length; i++) {
    const resource = resourceType[i]
    const option: JobInfoUncheckedCreateInput = {
      integrationId: integration.id,
      status: 'SUCCESS',
      resourceTypeId: resource.id,
    }
    await prisma.jobInfo.create({
      data: option,
    })
  }
}

async function createIntegration() {
  const providers = Object.keys(PROVIDER)
  for (let i = 0; i < providers.length; i++) {
    const name = `${providers[i]} Account`
    const option: IntegrationCreateInput = {
      name,
      userId: DEMO_ADMIN_ID,
      orgId: DEMO_ORG_ID,
      provider: providers[i] as CloudProvider,
      status: 'ACTIVE',
      cloudIdentity: randomBytes(12).toString('hex'),
      isConnected: true,
      integrationMethod: 'USER_IDENTITY',
      isSyncHistorical: true,
    }
    await prisma.integration.create({ data: option })
  }
}

async function generateAssets(integration) {
  const resourceType = await prisma.resourceType.findMany()
  const mapResourceTypeId = {}
  resourceType.forEach((item) => {
    mapResourceTypeId[item.id] = item
  })
  const jobs = await prisma.jobInfo.findMany({
    where: {
      integrationId: integration.id,
      resourceType: {
        category: {
          type: 'CLOUD_RESOURCE',
        },
      },
    },
  })

  if (jobs.length) {
    const provider = PROVIDER[integration.provider]
    const seedAssets = provider.asset
    const dataInsert = []
    let count = 0
    const average = Math.ceil(seedAssets / jobs.length)
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i]
      const resourceType = mapResourceTypeId[job.resourceTypeId]
      const assetName = resourceType.name
      if (VARIANT_SEED[assetName]) {
        let seedData = VARIANT_SEED[assetName]
        if (
          assetName === ResourceTypeEnum.CE_INSTANCE ||
          assetName === ResourceTypeEnum.CE_SPOT_INSTANCE ||
          assetName === ResourceTypeEnum.CE_RESERVED_INSTANCE ||
          assetName === ResourceTypeEnum.CE_IMAGE ||
          assetName === ResourceTypeEnum.CE_NETWORK_INTERFACE ||
          assetName === ResourceTypeEnum.CE_SECURITY_GROUP
        ) {
          if (VARIANT_SEED_ANOTHER[integration.provider][assetName]) {
            seedData = VARIANT_SEED_ANOTHER[integration.provider][assetName]
          } else {
            continue
          }
        }

        for (let j = 0; j < average; j++) {
          if (count === seedAssets) {
            break
          }
          const cloudId = getAssetName(assetName)
          const regionIdx = randomIdx(provider.regions)
          let stateIdx = randomIdx(STATE_ASSET)
          if (
            integration.provider === 'DO' ||
            integration.provider === 'ALC' ||
            integration.provider === 'GCP'
          ) {
            stateIdx = 0
          } else if (integration.provider === 'HUAWEI') {
            stateIdx = randomIdx(['RUNNING', 'PENDING'])
          }
          const regionId = provider.regions[regionIdx]
          const zoneId = `${regionId}-${ARRAY_ZONE[randomIdx(ARRAY_ZONE)]}`
          const data: any = {
            cloudId,
            name: cloudId,
            jobInfoId: job.id,
            variant: {},
            resourceState: STATE_ASSET[stateIdx],
            regionId: regionId,
            zoneId: zoneId,
          }

          data.variant = await HelperIntegration.remakeVariant(seedData, data)

          const dayIdx = Math.floor(dateRandom(j, integration.provider))
          const date = moment().subtract(dayIdx, 'days')
          data.resourceCreatedTime = date.utc().toDate()
          dataInsert.push(data)
          count++
          logger.log(
            `Provider ${provider.name} - ${count} - Cloud Id: ${cloudId}`,
          )
          await prisma.resourceData.create({ data: data })
        }
      }

      if (count === seedAssets) {
        break
      }
    }
  }
}

function getAssetName(assetName) {
  return `${RESOURCE_NAME[assetName]}-${randomBytes(12).toString('hex')}`
}

function pullMetricsHourly(integration) {
  // metrics for instance, volume, load balancer, disk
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

  const job = await prisma.jobInfo.findMany({
    where: {
      integrationId: integration.id,
      resourceType: {
        categoryId: RESOURCE_CATEGORY_IDS.METRICS,
      },
    },
  })

  const mapJobResourceTypeId = {}
  job.forEach((item) => {
    mapJobResourceTypeId[item.resourceTypeId] = item
  })

  let metricsType = []
  if (resourceType === ResourceTypeEnum.CE_INSTANCE) {
    metricsType = metricInstance
  } else if (resourceType === ResourceTypeEnum.CE_VOLUME) {
    metricsType = metricVolume
  } else if (resourceType === ResourceTypeEnum.CE_LOAD_BALANCER) {
    metricsType = metricLoadBalancer
  }

  if (resourceData.length) {
    const metricHourly = DEMO_GENERATE_TIME * 24
    for (let i = 0; i < resourceData.length; i++) {
      const dataInsertRecentDays = []
      const countRecentDays = {}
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

          if (!countRecentDays[type]) {
            countRecentDays[type] = 0
          }
          if (countRecentDays[type] <= recentDays) {
            dataInsertRecentDays.push(option)
            countRecentDays[type]++
          }

          dataInsert.push(option)
        }
      }
      await aggregateMetric(dataInsert)

      await prisma.resourceMetricsHourly.createMany({
        data: dataInsertRecentDays,
      })
      logger.log(`Metrics for ${resource.cloudId}`)
    }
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
  aggregateHourlyDataToDaily: (dataHourly) => {
    const res = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime)
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${
        i.type
      }-${i.jobInfoId}`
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

  aggregateHourlyDataToWeekly: (dataHourly) => {
    const res = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime).weekday(1)
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${
        i.type
      }-${i.jobInfoId}`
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

  aggregateHourlyDataToMonthly: (dataHourly) => {
    const res = {}

    // Counter to track total count of cloudId-type -> To calculate AVG
    const counter: {
      [key: string]: number
    } = {}

    for (const i of dataHourly) {
      const date = moment(i.datetime).startOf('month')
      const datetimeUTC = moment.utc(date.startOf('day').toDate())
      const key = `${datetimeUTC.format(DATE_FORMAT.YM)}-${i.cloudId}-${
        i.type
      }-${i.jobInfoId}`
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

async function pullCostDaily(integration) {
  const jobs = await prisma.jobInfo.findMany({
    where: {
      integrationId: integration.id,
      resourceType: {
        is: {
          name: CostTypesEnum.COST_DAILY,
          categoryId: {
            equals: RESOURCE_CATEGORY_IDS.COST,
          },
        },
      },
    },
  })
  if (jobs.length) {
    const job = jobs[0]
    const resourceData = await prisma.resourceData.findMany({
      where: {
        jobInfo: {
          integrationId: integration.id,
        },
      },
    })

    if (resourceData.length) {
      for (let i = 0; i < resourceData.length; i++) {
        const dataInsert = []
        const resource = resourceData[i]
        // daily cost
        for (let j = 0; j < DEMO_GENERATE_TIME; j++) {
          const date = moment()
            .subtract(j, 'days')
            .format('YYYY-MM-DD 00:00:00')
          const amount = amountRandom(j, integration.provider)
          const option: CostDailyUncheckedCreateInput = {
            cloudId: resource.cloudId,
            jobInfoId: job.id,
            startDate: moment(date).utc().toDate(),
            endDate: moment(date).utc().toDate(),
            amount: amount,
            amountInUsd: amount,
            currencyUnit: 'USD',
          }
          dataInsert.push(option)
        }
        await prisma.costDaily.createMany({
          data: dataInsert,
          skipDuplicates: true,
        })
        logger.log(`Cost for ${resource.cloudId}`)
      }
    }
  }
}

function randomData(from, to, float = true) {
  return +_.random(from, to, float).toFixed(2)
}

function randomIdx(arr) {
  return Math.floor(Math.random() * arr.length)
}

function amountRandom(idx, provider) {
  if (provider === 'AWS') {
    if (idx >= 0 && idx < 10) {
      return randomData(50, 70, true)
    }
    if (idx >= 10 && idx < 20) {
      return randomData(40, 70, true)
    }
    if (idx >= 20 && idx < 30) {
      return randomData(20, 30, true)
    }
    if (idx >= 30 && idx < 40) {
      return randomData(23, 30, true)
    }
    if (idx >= 40 && idx < 50) {
      return randomData(40, 50, true)
    }
    if (idx >= 60 && idx < 70) {
      return randomData(40, 50, true)
    }
    if (idx >= 70 && idx < 80) {
      return randomData(5, 10, true)
    }
    if (idx >= 80 && idx < 90) {
      return randomData(5, 10, true)
    }
  }

  if (provider === 'GCP') {
    if (idx >= 0 && idx < 10) {
      return randomData(50, 70, true)
    }
    if (idx >= 10 && idx < 20) {
      return randomData(40, 70, true)
    }
    if (idx >= 20 && idx < 30) {
      return randomData(30, 35, true)
    }
    if (idx >= 30 && idx < 40) {
      return randomData(23, 30, true)
    }
    if (idx >= 40 && idx < 50) {
      return randomData(20, 30, true)
    }
    if (idx >= 60 && idx < 70) {
      return randomData(1, 10, true)
    }
    if (idx >= 70 && idx < 80) {
      return randomData(30, 40, true)
    }
    if (idx >= 80 && idx < 90) {
      return randomData(50, 60, true)
    }
  }

  if (provider === 'DO') {
    if (idx >= 0 && idx < 10) {
      return randomData(35, 40, true)
    }
    if (idx >= 10 && idx < 20) {
      return randomData(35, 40, true)
    }
    if (idx >= 20 && idx < 30) {
      return randomData(30, 35, true)
    }
    if (idx >= 30 && idx < 40) {
      return randomData(23, 30, true)
    }
    if (idx >= 40 && idx < 50) {
      return randomData(20, 30, true)
    }
    if (idx >= 60 && idx < 70) {
      return randomData(1, 10, true)
    }
    if (idx >= 70 && idx < 80) {
      return randomData(30, 40, true)
    }
    if (idx >= 80 && idx < 90) {
      return randomData(70, 80, true)
    }
  }

  if (provider === 'ALC') {
    if (idx >= 0 && idx < 10) {
      return randomData(10, 30, true)
    }
    if (idx >= 10 && idx < 20) {
      return randomData(10, 20, true)
    }
    if (idx >= 20 && idx < 30) {
      return randomData(30, 35, true)
    }
    if (idx >= 30 && idx < 40) {
      return randomData(30, 40, true)
    }
    if (idx >= 40 && idx < 50) {
      return randomData(60, 70, true)
    }
    if (idx >= 60 && idx < 70) {
      return randomData(60, 70, true)
    }
    if (idx >= 70 && idx < 80) {
      return randomData(60, 70, true)
    }
    if (idx >= 80 && idx < 90) {
      return randomData(70, 80, true)
    }
  }

  if (provider === 'TCC') {
    if (idx >= 0 && idx < 10) {
      return randomData(20, 80, true)
    }
    if (idx >= 10 && idx < 20) {
      return randomData(20, 50, true)
    }
    if (idx >= 20 && idx < 30) {
      return randomData(40, 45, true)
    }
    if (idx >= 30 && idx < 40) {
      return randomData(50, 60, true)
    }
    if (idx >= 40 && idx < 50) {
      return randomData(20, 30, true)
    }
    if (idx >= 60 && idx < 70) {
      return randomData(20, 30, true)
    }
    if (idx >= 70 && idx < 80) {
      return randomData(40, 40, true)
    }
    if (idx >= 80 && idx < 90) {
      return randomData(40, 50, true)
    }
  }

  if (provider === 'HUAWEI') {
    if (idx >= 0 && idx < 10) {
      return randomData(50, 90, true)
    }
    if (idx >= 10 && idx < 20) {
      return randomData(40, 70, true)
    }
    if (idx >= 20 && idx < 30) {
      return randomData(20, 65, true)
    }
    if (idx >= 30 && idx < 40) {
      return randomData(23, 55, true)
    }
    if (idx >= 40 && idx < 50) {
      return randomData(12, 30, true)
    }
    if (idx >= 60 && idx < 70) {
      return randomData(12, 30, true)
    }
    if (idx >= 70 && idx < 80) {
      return randomData(1, 20, true)
    }
    if (idx >= 80 && idx < 90) {
      return randomData(1, 30, true)
    }
  }

  return randomData(0.5, 70, true)
}

function dateRandom(idx, provider) {
  if (provider === 'AWS') {
    if (idx >= 0 && idx < 3) {
      return randomData(1, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 3 && idx < 8) {
      return randomData(30, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 8 && idx < 12) {
      return randomData(30, DEMO_GENERATE_TIME / 4, true)
    }
    if (idx >= 12 && idx < 14) {
      return randomData(33, DEMO_GENERATE_TIME / 4, true)
    }
    if (idx >= 14 && idx < 16) {
      return randomData(50, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 16 && idx < 20) {
      return randomData(50, DEMO_GENERATE_TIME / 2, true)
    }
  }

  if (provider === 'GCP') {
    if (idx >= 0 && idx < 3) {
      return randomData(1, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 3 && idx < 8) {
      return randomData(40, 45, true)
    }
    if (idx >= 8 && idx < 12) {
      return randomData(40, 45, true)
    }
    if (idx >= 12 && idx < 14) {
      return randomData(33, 40, true)
    }
    if (idx >= 14 && idx < 16) {
      return randomData(30, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 16 && idx < 20) {
      return randomData(10, 20, true)
    }
  }

  if (provider === 'DO') {
    if (idx >= 0 && idx < 3) {
      return randomData(1, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 3 && idx < 5) {
      return randomData(1, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 5 && idx < 7) {
      return randomData(30, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 7 && idx < 8) {
      return randomData(45, DEMO_GENERATE_TIME / 2, true)
    }
    if (idx >= 8 && idx < 12) {
      return randomData(40, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 12 && idx < 14) {
      return randomData(33, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 14 && idx < 16) {
      return randomData(30, DEMO_GENERATE_TIME / 4, true)
    }
    if (idx >= 16 && idx < 20) {
      return randomData(10, DEMO_GENERATE_TIME / 6, true)
    }
  }

  if (provider === 'ALC') {
    if (idx >= 0 && idx < 3) {
      return randomData(1, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 3 && idx < 8) {
      return randomData(20, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 8 && idx < 12) {
      return randomData(40, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 12 && idx < 14) {
      return randomData(40, DEMO_GENERATE_TIME / 2, true)
    }
    if (idx >= 14 && idx < 16) {
      return randomData(70, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 16 && idx < 20) {
      return randomData(70, DEMO_GENERATE_TIME, true)
    }
  }

  if (provider === 'TCC') {
    if (idx >= 0 && idx < 3) {
      return randomData(1, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 3 && idx < 8) {
      return randomData(20, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 8 && idx < 12) {
      return randomData(40, DEMO_GENERATE_TIME / 2, true)
    }
    if (idx >= 12 && idx < 14) {
      return randomData(50, DEMO_GENERATE_TIME / 2, true)
    }
    if (idx >= 14 && idx < 16) {
      return randomData(20, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 16 && idx < 20) {
      return randomData(20, DEMO_GENERATE_TIME, true)
    }
  }

  if (provider === 'HUAWEI') {
    if (idx >= 0 && idx < 2) {
      return randomData(1, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 2 && idx < 4) {
      return randomData(10, DEMO_GENERATE_TIME / 2, true)
    }
    if (idx >= 4 && idx < 5) {
      return randomData(30, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 5 && idx < 7) {
      return randomData(20, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 7 && idx < 8) {
      return randomData(50, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 8 && idx < 12) {
      return randomData(30, DEMO_GENERATE_TIME / 2, true)
    }
    if (idx >= 12 && idx < 14) {
      return randomData(33, DEMO_GENERATE_TIME, true)
    }
    if (idx >= 14 && idx < 16) {
      return randomData(22, DEMO_GENERATE_TIME / 3, true)
    }
    if (idx >= 16 && idx < 20) {
      return randomData(22, DEMO_GENERATE_TIME / 4, true)
    }
  }

  return randomData(1, DEMO_GENERATE_TIME, true)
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

async function aggregateCost(integration) {
  const costJobInfos = await prisma.jobInfo.findMany({
    where: {
      integrationId: integration.id,
      integration: {
        orgId: DEMO_ORG_ID,
      },
      resourceType: {
        is: {
          categoryId: {
            equals: RESOURCE_CATEGORY_IDS.COST,
          },
        },
      },
    },
    include: {
      resourceType: true,
      integration: true,
    },
  })
  const dailyJobInfo = costJobInfos.find(
    (job) => job.resourceType.name === ResourceTypeEnum.COST_DAILY,
  )
  const monthlyJobInfo = costJobInfos.find(
    (job) => job.resourceType.name === ResourceTypeEnum.COST_MONTHLY,
  )
  const weeklyJobInfo = costJobInfos.find(
    (job) => job.resourceType.name === ResourceTypeEnum.COST_WEEKLY,
  )

  const dailyData = await prisma.costDaily.findMany({
    where: {
      jobInfoId: dailyJobInfo.id,
    },
  })

  const orgId = DEMO_ORG_ID

  // Transform
  const monthlyData = transformDailyToMonthlyCost(dailyData, monthlyJobInfo.id)
  const weeklyData = transformDailyToWeeklyCost(dailyData, weeklyJobInfo.id)

  costMonthlyService
    .syncToDb(orgId, monthlyJobInfo.id, monthlyData)
    .then(() => {
      logger.log(
        `Successfully sync to monthly cost: Count: ${monthlyData.length}`,
      )
    })
    .catch((e) => {
      logger.error(`Sync to DB Error: ${e}`)
    })

  costMonthlyService
    .syncToDbByIntegration(orgId, monthlyJobInfo.id, monthlyData)
    .then(() => {
      logger.log(
        `Successfully sync to monthly cost By Integration: Count: ${monthlyData.length}`,
      )
    })
    .catch((e) => {
      logger.error(`Sync to DB By Integration Error: ${e}`)
    })

  // costMonthlyService
  //   .syncToDbByDept(orgId, monthlyJobInfo.id, monthlyData)
  //   .then(() => {
  //     console.log(
  //       `Successfully sync to monthly cost by dept: Count: ${monthlyData.length}`,
  //     )
  //   })
  //   .catch((e) => {
  //     console.error(`Sync to DB by dept Error: ${e}`)
  //   })

  costMonthlyService
    .syncToDbByRegion(orgId, monthlyJobInfo.id, monthlyData)
    .then(() => {
      logger.log(
        `Successfully sync to monthly cost By Region: Count: ${monthlyData.length}`,
      )
    })
    .catch((e) => {
      logger.error(`Sync to DB By Region Error: ${e}`)
    })

  costMonthlyService
    .syncToDbByZone(orgId, monthlyJobInfo.id, monthlyData)
    .then(() => {
      logger.log(
        `Successfully sync to monthly cost by zone: Count: ${monthlyData.length}`,
      )
    })
    .catch((e) => {
      logger.error(`Sync to DB by zone Error: ${e}`)
    })

  costMonthlyService
    .syncToDbByResourceType(orgId, monthlyJobInfo.id, monthlyData)
    .then(() => {
      logger.log(
        `Successfully sync to monthly cost by resource type: Count: ${monthlyData.length}`,
      )
    })
    .catch((e) => {
      logger.error(`Sync to DB by resource type Error: ${e}`)
    })

  costWeeklyService
    .syncToDb(orgId, weeklyJobInfo.id, weeklyData)
    .then(() => {
      logger.log(
        `Successfully sync to weekly cost: Count: ${weeklyData.length}`,
      )
    })
    .catch((e) => {
      logger.error(e)
    })
}

const synCostBilling = async (integration) => {
  const jobInfo = await prisma.jobInfo.findFirst({
    where: {
      resourceType: {
        name: CostTypesEnum.COST_BILLING,
      },
      integration: {
        id: integration.id,
      },
    },
  })
  if (jobInfo) {
    const last7Days = moment(new Date())
      .subtract(DEMO_GENERATE_TIME, 'days')
      .toDate()
    const jobId = jobInfo.id
    const aggregateCost = await prisma.costDaily.groupBy({
      by: ['startDate'],
      _sum: {
        amountInUsd: true,
        amount: true,
      },
      where: {
        jobInfo: {
          integration: {
            id: integration.id,
          },
        },
        startDate: {
          gte: last7Days,
        },
      },
    })

    const data = aggregateCost.map((item) => {
      const billingCycle = moment(item.startDate).format(DATE_FORMAT.YM)
      const costBilling = {
        jobInfoId: jobId,
        date: item.startDate,
        amount: item._sum.amount,
        amountInUsd: item._sum.amountInUsd,
        currencyUnit: 'USD',
        billingCycle: billingCycle,
      }

      return costBilling
    })

    await prisma.costBilling.createMany({
      data,
      skipDuplicates: true,
    })
    logger.log('Sync Billing')
  }
}

const costMonthlyService = {
  syncToDb: async (orgId, jobInfoId, costData) => {
    const latestMonthlyCost = await prisma.costMonthly.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })
    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await prisma.costMonthly.deleteMany({
        where: {
          date: latestDate,
          jobInfoId,
        },
      })
    }

    await prisma.costMonthly.createMany({
      data: costData,
      skipDuplicates: true,
    })

    // Update accrued cost in ResourceData
    const integration = await prisma.integration.findFirst({
      where: {
        jobInfo: {
          some: {
            id: {
              equals: jobInfoId,
            },
          },
        },
        isDeleted: false,
      },
    })
  },

  syncToDbByIntegration: async (orgId, jobInfoId, costData) => {
    const data: any[] = await costMonthlyService.mapCostByIntegration(
      orgId,
      jobInfoId,
      'date',
      costData,
    )
    const latestMonthlyCost = await prisma.costMonthlyByIntegration.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })

    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await prisma.costMonthlyByIntegration.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await prisma.costMonthlyByIntegration.createMany({
      data,
      skipDuplicates: true,
    })
  },

  mapCostByIntegration: async (orgId, jobInfoId, groupByKey, costData) => {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataIntegration = await prisma.resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            isDeleted: false,
            isConnected: true,
            orgId,
          },
        },
      },
      select: {
        cloudId: true,
        jobInfo: {
          select: {
            integration: {
              select: {
                id: true,
                name: true,
                provider: true,
              },
            },
          },
        },
      },
    })
    const dataIntegrationFormatted = dataIntegration.reduce(
      (ac, a) => ({
        ...ac,
        [a.cloudId.toLowerCase()]: {
          id: a.jobInfo?.integration?.id,
          name: a.jobInfo?.integration?.name,
          provider: a.jobInfo?.integration?.provider,
        },
      }),
      {},
    )

    for (const i of costData) {
      const integration = dataIntegrationFormatted[i.cloudId.toLowerCase()]
      if (!integration) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...tmp } = i
      const integrationKey = `${integration.id}-${i[groupByKey]}`
      if (!(integrationKey in results)) {
        results[integrationKey] = {
          ...tmp,
          integrationId: integration.id,
          integrationName: integration.name,
          provider: integration.provider,
        }
      } else {
        results[integrationKey].amount += i.amount
        results[integrationKey].amountInUsd += i.amountInUsd
      }
    }

    return Object.values(results)
  },

  syncToDbByDept: async (orgId, jobInfoId, costData) => {
    // FIXME: Department field should be ID
    const data: any[] = await costMonthlyService.mapCostByDept(
      orgId,
      jobInfoId,
      'date',
      costData,
    )

    const latestMonthlyCost = await prisma.costMonthlyByDepartment.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })

    const latestDate = latestMonthlyCost?.date

    if (latestDate) {
      await prisma.costMonthlyByDepartment.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }

    await prisma.costMonthlyByDepartment.createMany({
      data,
      skipDuplicates: true,
    })
  },

  mapCostByDept: async (orgId, jobInfoId, groupByKey, costData) => {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataDept = await prisma.resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        tagMapping: {
          some: {
            tag: {
              is: {
                type: {
                  equals: 'SERVICE_CATEGORY',
                },
              },
            },
          },
        },
        jobInfo: {
          integration: {
            isDeleted: false,
            isConnected: true,
            orgId,
          },
        },
      },
      select: {
        cloudId: true,
        tagMapping: {
          select: {
            tag: true,
          },
        },
      },
    })

    return []

    // const dataDeptByTag = await CloudTagUtils.transformResourceDataByDepartment(
    //   orgId,
    //   dataDept,
    // )

    // const dataDeptFormatted = dataDeptByTag.reduce((ac, a) => {
    //   return {
    //     ...ac,
    //     [`${a.cloudId.toLowerCase()}-${a.departmentName}`]: a.departmentName,
    //   }
    // }, {})

    // const deptNames = []
    // for (const dataTag of dataDeptByTag) {
    //   if (deptNames.indexOf(dataTag.departmentName) < 0) {
    //     deptNames.push(dataTag.departmentName)
    //   }
    // }

    // for (const departmentName of deptNames) {
    //   for (const i of costData) {
    //     //dataDeptFormatted[item.cloudId]
    //     if (!dataDeptFormatted[`${i.cloudId}-${departmentName}`]) continue
    //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
    //     const { cloudId, ...tmp } = i
    //     const departmentKey = `${departmentName}-${i[groupByKey]}`
    //     if (!(departmentKey in results)) {
    //       results[departmentKey] = {
    //         ...tmp,
    //         department: departmentName,
    //       }
    //     } else {
    //       results[departmentKey].amount += i.amount
    //       results[departmentKey].amountInUsd += i.amountInUsd
    //     }
    //   }
    // }

    // return Object.values(results)
  },

  syncToDbByRegion: async (orgId, jobInfoId, costData) => {
    const data: any[] = await costMonthlyService.mapCostByRegion(
      orgId,
      jobInfoId,
      'date',
      costData,
    )

    // TODO: Sort or find max
    const latestMonthlyCost = await prisma.costMonthlyByRegion.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })

    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await prisma.costMonthlyByRegion.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await prisma.costMonthlyByRegion.createMany({
      data,
      skipDuplicates: true,
    })
  },

  mapCostByRegion: async (orgId, jobInfoId, groupByKey, costData) => {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataRegion = await prisma.resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            isDeleted: false,
            isConnected: true,
            orgId,
          },
        },
      },
      select: {
        cloudId: true,
        region: {
          select: {
            name: true,
          },
        },
      },
    })
    const dataRegionFormatted = dataRegion.reduce(
      (ac, a) => ({ ...ac, [a.cloudId.toLowerCase()]: a.region?.name }),
      {},
    )

    for (const i of costData) {
      const region = dataRegionFormatted[i.cloudId.toLowerCase()]
      if (!region) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...tmp } = i
      const regionKey = `${region}-${i[groupByKey]}`
      if (!(regionKey in results)) {
        results[regionKey] = {
          ...tmp,
          regionName: region,
        }
      } else {
        results[regionKey].amount += i.amount
        results[regionKey].amountInUsd += i.amountInUsd
      }
    }
    return Object.values(results)
  },

  syncToDbByZone: async (orgId, jobInfoId, costData) => {
    const data: any[] = await costMonthlyService.mapCostByZone(
      orgId,
      jobInfoId,
      'date',
      costData,
    )
    const latestMonthlyCost = await prisma.costMonthlyByZone.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })

    const latestDate = latestMonthlyCost?.date
    if (latestDate) {
      await prisma.costMonthlyByZone.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await prisma.costMonthlyByZone.createMany({
      data,
      skipDuplicates: true,
    })
  },

  mapCostByZone: async (orgId, jobInfoId, groupByKey, costData) => {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataZone = await prisma.resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            isDeleted: false,
            isConnected: true,
            orgId,
          },
        },
      },
      select: {
        cloudId: true,
        zoneId: true,
      },
    })
    const dataZoneFormatted = dataZone.reduce(
      (result, current) => ({
        ...result,
        [current.cloudId.toLowerCase()]: current.zoneId,
      }),
      {},
    )
    for (const i of costData) {
      const zoneId = dataZoneFormatted[i.cloudId.toLowerCase()]
      if (!zoneId) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...rest } = i
      const key = `${zoneId}-${i['date']}`
      if (!(key in results)) {
        results[key] = {
          ...rest,
          zoneId,
        }
      } else {
        results[key].amount += i.amount
        results[key].amountInUsd += i.amountInUsd
      }
    }
    return Object.values(results)
  },

  syncToDbByResourceType: async (orgId, jobInfoId, costData) => {
    const data: any[] = await costMonthlyService.mapCostByResourceType(
      orgId,
      jobInfoId,
      'date',
      costData,
    )

    const latestMonthlyCost = await prisma.costMonthlyByResourceType.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        date: 'desc',
      },
    })

    const latestDate = latestMonthlyCost?.date

    if (latestDate) {
      await prisma.costMonthlyByResourceType.deleteMany({
        where: {
          date: latestMonthlyCost.date,
          jobInfoId,
        },
      })
    }
    await prisma.costMonthlyByResourceType.createMany({
      data,
      skipDuplicates: true,
    })
  },

  mapCostByResourceType: async (orgId, jobInfoId, groupByKey, costData) => {
    const results: any = []
    const ids = costData.map((item) => item.cloudId.toLowerCase())
    const dataResourceType = await prisma.resourceData.findMany({
      where: {
        cloudId: {
          in: ids,
          mode: 'insensitive',
        },
        jobInfo: {
          integration: {
            isDeleted: false,
            isConnected: true,
            orgId,
          },
        },
      },
      select: {
        cloudId: true,
        jobInfo: {
          select: {
            resourceType: {
              select: {
                name: true,
                label: true,
              },
            },
          },
        },
      },
    })

    const formattedData = dataResourceType.reduce(
      (previous, current) => ({
        ...previous,
        [current.cloudId.toLowerCase()]: {
          name: current.jobInfo.resourceType?.name,
          label: current.jobInfo.resourceType?.label,
        },
      }),
      {},
    )

    // Map cost data with resource type
    for (const i of costData) {
      const resourceTypeName = formattedData[i.cloudId.toLowerCase()]
      if (!resourceTypeName) continue
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { cloudId, ...tmp } = i
      const resourceTypeKey = `${resourceTypeName.name}-${i['date']}`
      if (!(resourceTypeKey in results)) {
        results[resourceTypeKey] = {
          ...tmp,
          resourceTypeName: resourceTypeName.label,
        }
      } else {
        results[resourceTypeKey].amount += i.amount
        results[resourceTypeKey].amountInUsd += i.amountInUsd
      }
    }

    return Object.values(results)
  },
}

const costWeeklyService = {
  syncToDb: async (orgId, jobInfoId, costData) => {
    const latestWeeklyCost = await prisma.costWeekly.findFirst({
      where: {
        jobInfoId,
      },
      orderBy: {
        startDate: 'desc',
      },
    })

    const latestDate = latestWeeklyCost?.startDate
    if (latestDate) {
      await prisma.costWeekly.deleteMany({
        where: {
          startDate: latestWeeklyCost.startDate,
          jobInfoId,
        },
      })
    }

    await prisma.costWeekly.createMany({
      data: costData,
      skipDuplicates: true,
    })
  },
}

function transformDailyToMonthlyCost(costDailyData, jobInfoId) {
  const map = {}
  for (const costDailyRecord of costDailyData) {
    const year = costDailyRecord.startDate.getFullYear()
    const month = costDailyRecord.startDate.getMonth()
    const key = `${jobInfoId}-${costDailyRecord.cloudId}-${year}-${month}`
    if (!(key in map)) {
      map[key] = {
        date: new Date(Date.UTC(year, month, 1)),
        amount: costDailyRecord.amount,
        amountInUsd: costDailyRecord.amountInUsd,
        currencyUnit: costDailyRecord.currencyUnit,
        jobInfoId,
        cloudId: costDailyRecord.cloudId,
      }
    } else {
      map[key].amount += costDailyRecord.amount
      map[key].amountInUsd += costDailyRecord.amountInUsd
    }
  }
  return Object.values(map)
}

function transformDailyToWeeklyCost(costDailyData, jobInfoId) {
  const map = {}
  for (const costDailyRecord of costDailyData) {
    const week = moment(costDailyRecord.startDate).isoWeek()
    const startDate = moment(costDailyRecord.startDate).startOf('isoWeek')
    const endDate = moment(costDailyRecord.startDate).endOf('isoWeek')
    const year = moment(startDate).year()
    const key = `${jobInfoId}-${costDailyRecord.cloudId}-${week}-${year}`
    if (!(key in map)) {
      map[key] = {
        startDate: startDate.toDate(),
        endDate: endDate.toDate(),
        amount: costDailyRecord.amount,
        amountInUsd: costDailyRecord.amountInUsd,
        currencyUnit: costDailyRecord.currencyUnit,
        jobInfoId,
        cloudId: costDailyRecord.cloudId,
        weekOfYear: week,
        year: year,
      }
    }
  }
  return Object.values(map)
}

function pullRecommendation(integration) {
  getRecommendation(integration)

  if (integration.provider === 'GCP') {
    getRecommenderInsight(integration)
  }
}

async function getRecommendation(integration) {
  const resourcesInstance = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integration: {
          orgId: DEMO_ORG_ID,
          id: integration.id,
        },
        resourceType: {
          is: {
            name: {
              in: [ResourceTypeEnum.CE_INSTANCE],
            },
          },
        },
      },
    },
    include: {
      jobInfo: {
        include: {
          resourceType: true,
        },
      },
    },
  })

  const resourcesVolume = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integration: {
          orgId: DEMO_ORG_ID,
          id: integration.id,
        },
        resourceType: {
          is: {
            name: {
              in: [ResourceTypeEnum.CE_VOLUME],
            },
          },
        },
      },
    },
    include: {
      jobInfo: {
        include: {
          resourceType: true,
        },
      },
    },
  })

  const resourcesEIP = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integration: {
          orgId: DEMO_ORG_ID,
          id: integration.id,
        },
        resourceType: {
          is: {
            name: {
              in: [ResourceTypeEnum.CE_ELASTIC_IP],
            },
          },
        },
      },
    },
    include: {
      jobInfo: {
        include: {
          resourceType: true,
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
            equals: RESOURCE_CATEGORY_IDS.RECOMMENDATION,
          },
        },
      },
    },
    include: {
      resourceType: true,
      integration: true,
    },
  })

  if (jobs.length) {
    const times = 20
    for (const job of jobs) {
      const dataInsert = []
      const resourceName = job.resourceType.name
      switch (resourceName) {
        case ResourceTypeEnum.IDLE_VM_RECOMMENDER:
          if (integration.provider === 'GCP') {
            const seed = RECOMMENDATION_TYPE[integration.provider][resourceName]
            if (resourcesInstance.length) {
              for (let i = 0; i < resourcesInstance.length; i++) {
                const resource = resourcesInstance[i]
                for (let j = 0; j < times; j++) {
                  const option = fakeRecommendation(
                    job,
                    resource,
                    seed[randomIdx(seed)],
                  )
                  dataInsert.push(option)
                }
              }
            }
          }
          break
        case ResourceTypeEnum.IDLE_PD_RECOMMENDER:
          if (
            integration.provider === 'GCP' ||
            integration.provider === 'AZURE'
          ) {
            const seed = RECOMMENDATION_TYPE[integration.provider][resourceName]
            if (resourcesVolume.length) {
              for (let i = 0; i < resourcesVolume.length; i++) {
                const resource = resourcesVolume[i]
                for (let j = 0; j < times; j++) {
                  const option = fakeRecommendation(
                    job,
                    resource,
                    seed[randomIdx(seed)],
                  )
                  dataInsert.push(option)
                }
              }
            }
          }
          break
        case ResourceTypeEnum.IDLE_IP_ADDRESS_RECOMMENDER:
          if (integration.provider === 'GCP') {
            const seed = RECOMMENDATION_TYPE[integration.provider][resourceName]
            if (resourcesEIP.length) {
              for (let i = 0; i < resourcesEIP.length; i++) {
                const resource = resourcesEIP[i]
                for (let j = 0; j < times; j++) {
                  const option = fakeRecommendation(
                    job,
                    resource,
                    seed[randomIdx(seed)],
                  )
                  dataInsert.push(option)
                }
              }
            }
          }
          break

        case ResourceTypeEnum.RIGHTSIZING_RECOMMENDER:
          if (
            integration.provider === 'GCP' ||
            integration.provider === 'AWS'
          ) {
            const seed = RECOMMENDATION_TYPE[integration.provider][resourceName]
            if (resourcesInstance.length) {
              for (let i = 0; i < resourcesInstance.length; i++) {
                const resource = resourcesInstance[i]
                for (let j = 0; j < times; j++) {
                  const option = fakeRecommendation(
                    job,
                    resource,
                    seed[randomIdx(seed)],
                  )
                  dataInsert.push(option)
                }
              }
            }
          }
          break
        case ResourceTypeEnum.ADVISOR_CHECK_RECOMMENDER:
          if (integration.provider === 'AWS') {
            const seed = RECOMMENDATION_TYPE[integration.provider][resourceName]
            for (let i = 0; i < 70; i++) {
              const option = fakeRecommendation(
                job,
                null,
                seed[randomIdx(seed)],
              )
              dataInsert.push(option)
            }
          }
          break

        default:
          break
      }

      prisma.recommendation.createMany({ data: dataInsert }).catch((e) => {
        logger.log(e)
      })
      logger.log(`Recommendation ${job.id}`)
    }
  }
}

function fakeRecommendation(job, resource: any, seedData, isInsight = false) {
  const seed = _.cloneDeep(seedData)
  const provider = job.integration.provider
  const providerType = PROVIDER[provider]
  const cloudId = resource?.cloudId
  const randomUuid = uuid()
  const savingCost = randomData(40, 90, true)
  const keys = Object.keys(seed)
  for (const key of keys) {
    if (key === 'variant') {
      continue
    }

    switch (key) {
      case 'description':
        if (provider === 'AWS') {
          if (seed[key] && seed[key].indexOf('[SAVING_COST]') > -1) {
            seed[key] = seed[key].replace('[SAVING_COST]', savingCost)
          }
        }

        if (provider === 'GCP') {
          if (seed[key] && seed[key].indexOf('[CLOUD_ID]') > -1) {
            seed[key] = seed[key].replace('[CLOUD_ID]', cloudId)
          }
        }
        break
      case 'title':
        if (seed[key] && seed[key].indexOf('[CLOUD_ID]') > -1) {
          seed[key] = seed[key].replace('[CLOUD_ID]', cloudId)
        }
        break

      case 'recommendationCloudId':
      case 'recommenderInsightCloudId':
        if (seed[key] && seed[key].indexOf('[CLOUD_ID]') > -1) {
          seed[key] = seed[key].replace('[CLOUD_ID]', cloudId)
        } else {
          if (seed[key] && seed[key].indexOf('[RANDOM_UUID]') > -1) {
            seed[key] = seed[key].replace('[RANDOM_UUID]', randomUuid)
          }
        }
        break

      case 'name':
        if (seed[key] && seed[key].indexOf('[RANDOM_UUID]') > -1) {
          seed[key] = seed[key].replace('[RANDOM_UUID]', randomUuid)
        }
        break

      case 'potentialSaving':
        if (seed[key] && seed[key].indexOf('[SAVING_COST]') > -1) {
          seed[key] = +seed[key].replace('[SAVING_COST]', savingCost)
        }

        break
      case 'location':
      case 'regionId': {
        const regionIdx = randomIdx(providerType.regions)
        seed[key] = providerType.regions[regionIdx]
        break
      }

      case 'cloudState':
        seed[key] = CloudRecommendationState.ACTIVE
        break

      default:
        break
    }
  }
  if (!isInsight && !seed['priority']) {
    seed['priority'] = 'LOW'
  }
  seed.jobInfoId = job.id

  if (resource) {
    seed.resourceDataId = resource.id
  }

  return seed
}

async function getRecommenderInsight(integration) {
  const resourcesInstance = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integration: {
          orgId: DEMO_ORG_ID,
          id: integration.id,
        },
        resourceType: {
          is: {
            name: {
              in: [ResourceTypeEnum.CE_INSTANCE],
            },
          },
        },
      },
    },
    include: {
      jobInfo: {
        include: {
          resourceType: true,
        },
      },
    },
  })

  const resourcesVolume = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integration: {
          orgId: DEMO_ORG_ID,
          id: integration.id,
        },
        resourceType: {
          is: {
            name: {
              in: [ResourceTypeEnum.CE_VOLUME],
            },
          },
        },
      },
    },
    include: {
      jobInfo: {
        include: {
          resourceType: true,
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
            equals: RESOURCE_CATEGORY_IDS.RECOMMENDER_INSIGHT,
          },
        },
      },
    },
    include: {
      resourceData: true,
      integration: true,
      resourceType: true,
    },
  })

  if (jobs.length) {
    const times = 5
    for (const job of jobs) {
      const dataInsert = []
      const resourceName = job.resourceType.name
      switch (resourceName) {
        case ResourceTypeEnum.CPU_USAGE_RECOMMENDER_INSIGHT:
          if (integration.provider === 'GCP') {
            const seed =
              RECOMMENDATION_INSIGHT_SEED[integration.provider][resourceName]
            if (resourcesInstance.length) {
              for (let i = 0; i < resourcesInstance.length; i++) {
                const resource = resourcesInstance[i]
                for (let j = 0; j < times; j++) {
                  const option = fakeRecommendation(
                    job,
                    resource,
                    seed[randomIdx(seed)],
                    true,
                  )
                  dataInsert.push(option)
                }
              }
            }
          }
          break
        case ResourceTypeEnum.NETWORK_USAGE_RECOMMENDER_INSIGHT:
          if (integration.provider === 'GCP') {
            const seed =
              RECOMMENDATION_INSIGHT_SEED[integration.provider][resourceName]
            if (resourcesVolume.length) {
              for (let i = 0; i < resourcesVolume.length; i++) {
                const resource = resourcesVolume[i]
                for (let j = 0; j < times; j++) {
                  const option = fakeRecommendation(
                    job,
                    resource,
                    seed[randomIdx(seed)],
                    true,
                  )
                  dataInsert.push(option)
                }
              }
            }
            if (resourcesInstance.length) {
              for (let i = 0; i < resourcesInstance.length; i++) {
                const resource = resourcesInstance[i]
                for (let j = 0; j < times; j++) {
                  const option = fakeRecommendation(
                    job,
                    resource,
                    seed[randomIdx(seed)],
                    true,
                  )
                  dataInsert.push(option)
                }
              }
            }
          }
          break

        default:
          break
      }

      prisma.recommenderInsight.createMany({ data: dataInsert }).catch((e) => {
        logger.log(e)
      })
      logger.log(`Recommender Insight ${job.id}`)
    }
  }
}

main()
  .catch(async (e) => {
    logger.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
