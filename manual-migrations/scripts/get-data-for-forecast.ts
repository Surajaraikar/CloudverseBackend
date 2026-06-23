/* eslint-disable prefer-const */
// seed for users
import { PrismaClient } from '@prisma/client'
import moment from 'moment'
import { CloudProvider } from '../../src/@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PerformanceMetricsTypeEnum } from '../../src/@generated/prisma-nestjs-graphql/prisma/performance-metrics-type.enum'
import { VALID_INTEGRATION_WHERE } from '../../src/common/constants/queries/integration.query'
import { ResourceTypeEnum } from '../../src/common/enums/resource-types.enum'
import { CipherData } from '../../src/common/types/cipher-credentials'
import AwsKmsUtils from '../../src/utils/aws.kms.utils'
import * as csvWriter from 'csv-writer'
import { DATE_FORMAT } from '@common/constants/time.constant'
const fs = require('fs')

const orgId = 2
const prisma = new PrismaClient()
async function main() {
  console.log('start...')
  await getVMs()
  await getVL()
  await getLB()
}

async function getVMs() {
  // Variant resource_data
  // Number of vCPUs
  // RAM
  // Storage Capacity
  // VM Disk size

  // Raw resource_data
  // Instance ID
  // Cloud provider
  // Region
  // Resource type

  // Metric
  // CPU Utilization
  // Memory Utilization
  // Network Traffic - Ingress
  // Network Traffic - Egress

  // Cost
  // Daily Accrued Cost
  const rawResources = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        resourceType: {
          name: {
            in: [
              ResourceTypeEnum.CE_INSTANCE,
              ResourceTypeEnum.CE_SPOT_INSTANCE,
            ],
          },
        },
        integration: {
          orgId,
          ...VALID_INTEGRATION_WHERE,
        },
      },
      isDeleted: false,
    },
    include: {
      jobInfo: {
        include: {
          integration: true,
          resourceType: true,
        },
      },
    },
  })
  const keyResources = {}
  const res = await Promise.all(
    rawResources.map(async (item) => {
      const result = await AwsKmsUtils.decryptKey(
        item.variant as CipherData,
      ).catch((e) => {
        console.log('Error decrypt >>>', e)
      })
      item.variant = result
      // Number of vCPUs
      // Storage Capacity
      // VM Disk size
      let cpus = 1
      // eslint-disable-next-line prefer-const
      let storageCapacity = 10
      let vmDiskSize = 0
      let ram = 0
      switch (item.jobInfo.integration.provider) {
        case CloudProvider.ALC: {
          cpus = result.cpu || 1
          ram = result.memory || 0.5
          break
        }
        case CloudProvider.AWS: {
          cpus = result.CpuOptions?.CoreCount || 1
          ram = awsInstanceTypeMapping[result.InstanceType]?.memory || 0.5
          break
        }
        case CloudProvider.AZURE: {
          cpus = result.cpu
          ram = result.memory
          if (result.sku?.name) {
            cpus = azureInstanceTypeMapping[result.sku?.name]?.cpu || 1
            ram = azureInstanceTypeMapping[result.sku?.name]?.memory || 1
          }
          if (result.hardwareProfile?.vmSize) {
            cpus =
              azureInstanceTypeMapping[result.hardwareProfile?.vmSize]?.cpu || 1
            ram =
              azureInstanceTypeMapping[result.hardwareProfile?.vmSize]
                ?.memory || 0.5
          }
          // console.log('AZURE: >>> ', result)
          break
        }
        case CloudProvider.DO: {
          ram = result.memory || 0.5
          cpus = result.vcpus || 1
          storageCapacity = result.disk || 10
          break
        }
        case CloudProvider.GCP: {
          const split = result.machineType.split('/')
          const instanceType = split[split.length - 1]
          cpus = gcpInstanceTypeMapping[instanceType]?.cpu || 1
          ram = gcpInstanceTypeMapping[instanceType]?.memory || 0.5
          storageCapacity = result.disks?.[0]?.diskSizeGb || 10
          vmDiskSize = result.disks?.[1]?.diskSizeGb || 10

          // console.log('DO: >>> ', JSON.stringify(result))
          break
        }
        case CloudProvider.HUAWEI: {
          cpus = result.flavor?.vcpus || 1
          ram = result.flavor?.ram || 0.5
          storageCapacity = result.flavor?.disk || 10
          break
        }
        case CloudProvider.TCC: {
          cpus = result.CPU || 1
          ram = result.Memory || 0.5
          storageCapacity = result.SystemDisk?.DiskSize || 10
          break
        }
      }
      return {
        instanceId: item.cloudId.toLowerCase(),
        cloudProvider: item.jobInfo.integration.provider,
        region: item.regionId,
        resourceType: item.jobInfo.resourceType.name,
        cpus,
        ram,
        storageCapacity,
        vmDiskSize,
      }
    }),
  )
  for (const item of res) {
    keyResources[item.instanceId.toLowerCase()] = item
  }

  // Get cost
  const listResourceIds = res.map((item) => item.instanceId.toLowerCase())
  const listCostRaw = await prisma.costDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
    },
  })
  const mappedData = {}
  for (const item of listCostRaw) {
    const date = moment(item.endDate).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    mappedData[key] = {
      ...keyResources[item.cloudId.toLowerCase()],
      accruedCost: item.amountInUsd,
      date,
    }
  }

  // Get metric
  const listMetricRaw = await prisma.resourceMetricsDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
    },
  })
  for (const item of listMetricRaw) {
    const date = moment(item.datetime).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    switch (item.type) {
      case PerformanceMetricsTypeEnum.CPU_UTILIZATION: {
        if (mappedData[key]) {
          mappedData[key].cpuUtilization = item.avgValue
        }
        break
      }
      case PerformanceMetricsTypeEnum.MEMORY_USAGE: {
        if (mappedData[key]) {
          mappedData[key].memoryUtilization = item.avgValue
          if (mappedData[key].cloudProvider === CloudProvider.TCC) {
            mappedData[key].memoryUtilization =
              (mappedData[key].memoryUtilization / 100) * mappedData[key].ram
          }
          if (mappedData[key].cloudProvider === CloudProvider.AZURE) {
            mappedData[key].memoryUtilization =
              mappedData[key].ram * 1024 -
              mappedData[key].memoryUtilization / 1000000
          }
        }
        break
      }
      case PerformanceMetricsTypeEnum.NETWORK_IN: {
        if (mappedData[key]) {
          mappedData[key].networkIn = item.avgValue
          if (mappedData[key].cloudProvider === CloudProvider.TCC) {
            mappedData[key].networkIn = mappedData[key].networkIn * 1000000
          }
        }
        break
      }
      case PerformanceMetricsTypeEnum.NETWORK_OUT: {
        if (mappedData[key]) {
          mappedData[key].networkOut = item.avgValue
          if (mappedData[key].cloudProvider === CloudProvider.TCC) {
            mappedData[key].networkOut = mappedData[key].networkOut * 1000000
          }
        }
        break
      }
    }
  }

  const finalData = Object.values(mappedData)
    .map((item) => new vmResource(item))
    .sort((a, b) => {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : 0
    })
  caculatedAccruedCost(finalData)
  csvWriter
    .createObjectCsvWriter({
      path: 'manual-migrations/scripts/vm.csv',
      header: [
        { id: 'instanceId', title: 'instanceId' },
        { id: 'cloudProvider', title: 'cloudProvider' },
        { id: 'region', title: 'region' },
        { id: 'resourceType', title: 'resourceType' },
        { id: 'cpus', title: 'cpus' },
        { id: 'ram', title: 'ram' },
        { id: 'storageCapacity', title: 'storageCapacity' },
        { id: 'vmDiskSize', title: 'vmDiskSize' },
        { id: 'accruedCost', title: 'accruedCost' },
        { id: 'date', title: 'date' },
        { id: 'cpuUtilization', title: 'cpuUtilization (%)' },
        { id: 'memoryUtilization', title: 'memoryUtilization (MB)' },
        { id: 'networkIn', title: 'networkIn (Byte)' },
        { id: 'networkOut', title: 'networkOut (Byte)' },
      ],
    })
    .writeRecords(finalData)
    .catch((e) => {
      console.log('Error write csv >>>', e)
    })
}

async function getVL() {
  const rawResources = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        resourceType: {
          name: {
            in: [ResourceTypeEnum.CE_VOLUME],
          },
        },
        integration: {
          orgId,
          ...VALID_INTEGRATION_WHERE,
        },
      },
      isDeleted: false,
    },
    include: {
      jobInfo: {
        include: {
          integration: true,
          resourceType: true,
        },
      },
    },
  })
  const keyResources = {}
  const res = await Promise.all(
    rawResources.map(async (item) => {
      const result = await AwsKmsUtils.decryptKey(
        item.variant as CipherData,
      ).catch((e) => {
        console.log('Error decrypt >>>', e)
      })
      // Number of vCPUs
      // Storage Capacity
      // VM Disk size
      // eslint-disable-next-line prefer-const
      let storageCapacity = 0
      switch (item.jobInfo.integration.provider) {
        case CloudProvider.ALC: {
          storageCapacity = Number.parseInt(result.sizeGb || 0)
          break
        }
        case CloudProvider.AWS: {
          storageCapacity = Number.parseInt(result.Size || 0)
          break
        }
        case CloudProvider.AZURE: {
          storageCapacity = Number.parseInt(result.diskSizeGB || 0)
          break
        }
        case CloudProvider.DO: {
          storageCapacity = Number.parseInt(result.size_gigabytes || 0)
          break
        }
        case CloudProvider.GCP: {
          storageCapacity = Number.parseInt(result.sizeGb || 0)
          break
        }
        case CloudProvider.HUAWEI: {
          storageCapacity = Number.parseInt(result.size || 0)
          break
        }
        case CloudProvider.TCC: {
          storageCapacity = Number.parseInt(result.DiskSize || 0)
          break
        }
      }
      return {
        volumeId: item.cloudId.toLowerCase(),
        cloudProvider: item.jobInfo.integration.provider,
        region: item.regionId,
        resourceType: item.jobInfo.resourceType.name,
        storageCapacity,
      }
    }),
  )
  for (const item of res) {
    keyResources[item.volumeId.toLowerCase()] = item
  }
  // Get cost
  const listResourceIds = res.map((item) => item.volumeId.toLowerCase())
  const listCostRaw = await prisma.costDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
    },
  })
  const mappedData = {}
  for (const item of listCostRaw) {
    const date = moment(item.endDate).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    mappedData[key] = {
      ...keyResources[item.cloudId.toLowerCase()],
      accruedCost: item.amountInUsd,
      date,
    }
  }

  // Get metric
  const listMetricRaw = await prisma.resourceMetricsDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
      type: {
        in: [
          PerformanceMetricsTypeEnum.DISK_READ_OPS,
          PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
          // PerformanceMetricsTypeEnum.STORAGE_UTILIZATION,
        ],
      },
    },
  })
  for (const item of listMetricRaw) {
    const date = moment(item.datetime).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    switch (item.type) {
      case PerformanceMetricsTypeEnum.DISK_READ_OPS: {
        if (mappedData[key]) {
          mappedData[key].readIOPs = item.avgValue
        }
        break
      }
      case PerformanceMetricsTypeEnum.DISK_WRITE_OPS: {
        if (mappedData[key]) {
          mappedData[key].writeIOPs = item.avgValue
        }
        break
      }
      // Missing storageUtilization
      // case PerformanceMetricsTypeEnum.: {
      //   if (mappedData[key]) {
      //     mappedData[key].storageUtilization = item.avgValue
      //   }
      //   break
      // }
    }
  }

  const finalData = Object.values(mappedData)
    .map((item) => new vlResource(item))
    .sort((a, b) => {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : 0
    })
  caculatedAccruedCost(finalData)
  csvWriter
    .createObjectCsvWriter({
      path: 'manual-migrations/scripts/vl.csv',
      header: [
        { id: 'volumeId', title: 'volumeId' },
        { id: 'cloudProvider', title: 'cloudProvider' },
        { id: 'region', title: 'region' },
        { id: 'resourceType', title: 'resourceType' },
        { id: 'storageCapacity', title: 'storageCapacity' },
        { id: 'accruedCost', title: 'accruedCost' },
        { id: 'date', title: 'date' },
        { id: 'storageUtilization', title: 'storageUtilization' },
        { id: 'readIOPs', title: 'readIOPs' },
        { id: 'writeIOPs', title: 'writeIOPs' },
      ],
    })
    .writeRecords(finalData)
    .catch((e) => {
      console.log('Error write csv >>>', e)
    })
}

async function getLB() {
  const rawResources = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        resourceType: {
          name: {
            in: [
              ResourceTypeEnum.CE_LOAD_BALANCER,
              ResourceTypeEnum.CE_LOAD_BALANCER_APPLICATION,
              ResourceTypeEnum.CE_LOAD_BALANCER_ELASTIC_IP,
              ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK,
              ResourceTypeEnum.CE_LOAD_BALANCER_TARGET_GROUP,
            ],
          },
        },
        integration: {
          orgId,
          ...VALID_INTEGRATION_WHERE,
        },
      },
      isDeleted: false,
    },
    include: {
      jobInfo: {
        include: {
          integration: true,
          resourceType: true,
        },
      },
    },
  })
  const keyResources = {}
  const res = await Promise.all(
    rawResources.map(async (item) => {
      const result = await AwsKmsUtils.decryptKey(
        item.variant as CipherData,
      ).catch((e) => {
        console.log('Error decrypt >>>', e)
      })
      let maxNetworkTrafficCapacity = null
      let maxAllowedBandwidth = null
      switch (item.jobInfo.integration.provider) {
        case CloudProvider.ALC: {
          break
        }
        case CloudProvider.AWS: {
          // console.log('AWS >>>', result)
          break
        }
        case CloudProvider.AZURE: {
          // console.log('AZURE >>>', result)
          break
        }
        case CloudProvider.DO: {
          // console.log('DO >>>', result)
          break
        }
        case CloudProvider.GCP: {
          // console.log('GCP >>>', result)
          break
        }
        case CloudProvider.HUAWEI: {
          // console.log('HUAWEI >>>', result)
          break
        }
        case CloudProvider.TCC: {
          maxAllowedBandwidth = result.NetworkAttributes.InternetMaxBandwidthOut
          break
        }
      }
      return {
        lbId: item.cloudId.toLowerCase(),
        cloudProvider: item.jobInfo.integration.provider,
        region: item.regionId,
        resourceType: item.jobInfo.resourceType.name,
        maxNetworkTrafficCapacity,
        maxAllowedBandwidth,
      }
    }),
  )
  for (const item of res) {
    keyResources[item.lbId.toLowerCase()] = item
  }
  // Get cost
  const listResourceIds = res.map((item) => item.lbId.toLowerCase())
  const listCostRaw = await prisma.costDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
    },
  })
  const mappedData = {}
  for (const item of listCostRaw) {
    const date = moment(item.endDate).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    mappedData[key] = {
      ...keyResources[item.cloudId.toLowerCase()],
      accruedCost: item.amountInUsd,
      date,
    }
  }

  // Get metric
  const listMetricRaw = await prisma.resourceMetricsDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
      type: {
        in: [
          PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN,
          PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT,
        ],
      },
    },
  })
  for (const item of listMetricRaw) {
    const date = moment(item.datetime).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    switch (item.type) {
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN: {
        if (mappedData[key]) {
          mappedData[key].networkIn = item.avgValue
        }
        break
      }
      case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT: {
        if (mappedData[key]) {
          mappedData[key].networkOut = item.avgValue
        }
        break
      }
      // Missing storageUtilization
      // case PerformanceMetricsTypeEnum.: {
      //   if (mappedData[key]) {
      //     mappedData[key].storageUtilization = item.avgValue
      //   }
      //   break
      // }
    }
  }

  const finalData = Object.values(mappedData)
    .map((item) => new lbResource(item))
    .sort((a, b) => {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : 0
    })
  caculatedAccruedCost(finalData)
  csvWriter
    .createObjectCsvWriter({
      path: 'manual-migrations/scripts/lb.csv',
      header: [
        { id: 'lbId', title: 'lbId' },
        { id: 'cloudProvider', title: 'cloudProvider' },
        { id: 'region', title: 'region' },
        { id: 'resourceType', title: 'resourceType' },
        { id: 'accruedCost', title: 'accruedCost' },
        { id: 'date', title: 'date' },
        { id: 'maxNetworkTrafficCapacity', title: 'maxNetworkTrafficCapacity' },
        { id: 'maxAllowedBandwidth', title: 'maxAllowedBandwidth' },
        { id: 'hits', title: 'hits' },
        { id: 'networkIn', title: 'networkIn' },
        { id: 'networkOut', title: 'networkOut' },
      ],
    })
    .writeRecords(finalData)
    .catch((e) => {
      console.log('Error write csv >>>', e)
    })
}

async function getStorage() {
  const rawResources = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        resourceType: {
          name: {
            in: [ResourceTypeEnum.CE_VOLUME],
          },
        },
        integration: {
          orgId,
          ...VALID_INTEGRATION_WHERE,
        },
      },
      isDeleted: false,
    },
    include: {
      jobInfo: {
        include: {
          integration: true,
          resourceType: true,
        },
      },
    },
  })
  const keyResources = {}
  const res = await Promise.all(
    rawResources.map(async (item) => {
      const result = await AwsKmsUtils.decryptKey(
        item.variant as CipherData,
      ).catch((e) => {
        console.log('Error decrypt >>>', e)
      })
      // Number of vCPUs
      // Storage Capacity
      // VM Disk size
      // eslint-disable-next-line prefer-const
      let storageCapacity = 0
      switch (item.jobInfo.integration.provider) {
        case CloudProvider.ALC: {
          storageCapacity = Number.parseInt(result.sizeGb || 0)
          break
        }
        case CloudProvider.AWS: {
          storageCapacity = Number.parseInt(result.Size || 0)
          break
        }
        case CloudProvider.AZURE: {
          storageCapacity = Number.parseInt(result.diskSizeGB || 0)
          break
        }
        case CloudProvider.DO: {
          storageCapacity = Number.parseInt(result.size_gigabytes || 0)
          break
        }
        case CloudProvider.GCP: {
          storageCapacity = Number.parseInt(result.sizeGb || 0)
          break
        }
        case CloudProvider.HUAWEI: {
          storageCapacity = Number.parseInt(result.size || 0)
          break
        }
        case CloudProvider.TCC: {
          storageCapacity = Number.parseInt(result.DiskSize || 0)
          break
        }
      }
      return {
        volumeId: item.cloudId.toLowerCase(),
        cloudProvider: item.jobInfo.integration.provider,
        region: item.regionId,
        resourceType: item.jobInfo.resourceType.name,
        storageCapacity,
      }
    }),
  )
  for (const item of res) {
    keyResources[item.volumeId.toLowerCase()] = item
  }
  // Get cost
  const listResourceIds = res.map((item) => item.volumeId.toLowerCase())
  const listCostRaw = await prisma.costDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
    },
  })
  const mappedData = {}
  for (const item of listCostRaw) {
    const date = moment(item.endDate).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    mappedData[key] = {
      ...keyResources[item.cloudId.toLowerCase()],
      accruedCost: item.amountInUsd,
      date,
    }
  }

  // Get metric
  const listMetricRaw = await prisma.resourceMetricsDaily.findMany({
    where: {
      cloudId: {
        in: listResourceIds,
        mode: 'insensitive',
      },
      type: {
        in: [
          PerformanceMetricsTypeEnum.DISK_READ_OPS,
          PerformanceMetricsTypeEnum.DISK_WRITE_OPS,
          // PerformanceMetricsTypeEnum.STORAGE_UTILIZATION,
        ],
      },
    },
  })
  for (const item of listMetricRaw) {
    const date = moment(item.datetime).format(DATE_FORMAT.DATE)
    const key = `${date}-${item.cloudId.toLowerCase()}`
    switch (item.type) {
      case PerformanceMetricsTypeEnum.DISK_READ_OPS: {
        if (mappedData[key]) {
          mappedData[key].readIOPs = item.avgValue
        }
        break
      }
      case PerformanceMetricsTypeEnum.DISK_WRITE_OPS: {
        if (mappedData[key]) {
          mappedData[key].writeIOPs = item.avgValue
        }
        break
      }
      // Missing storageUtilization
      // case PerformanceMetricsTypeEnum.: {
      //   if (mappedData[key]) {
      //     mappedData[key].storageUtilization = item.avgValue
      //   }
      //   break
      // }
    }
  }

  const finalData = Object.values(mappedData)
    .map((item) => new vlResource(item))
    .sort((a, b) => {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : 0
    })
  caculatedAccruedCost(finalData)
  csvWriter
    .createObjectCsvWriter({
      path: 'manual-migrations/scripts/vl.csv',
      header: [
        { id: 'volumeId', title: 'volumeId' },
        { id: 'cloudProvider', title: 'cloudProvider' },
        { id: 'region', title: 'region' },
        { id: 'resourceType', title: 'resourceType' },
        { id: 'storageCapacity', title: 'storageCapacity' },
        { id: 'accruedCost', title: 'accruedCost' },
        { id: 'date', title: 'date' },
        { id: 'storageUtilization', title: 'storageUtilization' },
        { id: 'readIOPs', title: 'readIOPs' },
        { id: 'writeIOPs', title: 'writeIOPs' },
      ],
    })
    .writeRecords(finalData)
    .catch((e) => {
      console.log('Error write csv >>>', e)
    })
}

main()
  .catch(async (e) => {
    console.log('Error query >>>', e)
    await prisma.$disconnect()
    process.exit(1)
  })
  .finally(async () => {
    console.log('Successfully')
    await prisma.$disconnect()
  })

const awsInstanceTypeMapping = {
  't3.nano': {
    cpu: 2,
    memory: 0.5,
  },
  't3.micro': {
    cpu: 2,
    memory: 1,
  },
  't2.nano': {
    cpu: 2,
    memory: 0.5,
  },
  't2.micro': {
    cpu: 1,
    memory: 1,
  },
  't2.small': {
    cpu: 1,
    memory: 2,
  },
  't2.medium': {
    cpu: 2,
    memory: 4,
  },
}

const azureInstanceTypeMapping = {
  Standard_B1s: {
    cpu: 1,
    memory: 1,
  },
  Standard_B2s: {
    cpu: 2,
    memory: 4,
  },
  Standard_B1ms: {
    cpu: 1,
    memory: 2,
  },
  Standard_D2lds_v5: {
    cpu: 2,
    memory: 4,
  },
}

const gcpInstanceTypeMapping = {
  'g1-small': {
    cpu: 1,
    memory: 1.7,
  },
  'f1-micro': {
    cpu: 1,
    memory: 0.6,
  },
  'e2-medium': {
    cpu: 2,
    memory: 4,
  },
  'e2-micro': {
    cpu: 2,
    memory: 1,
  },
}

class vmResource {
  instanceId: string
  cloudProvider: CloudProvider
  region: string
  instanceType: string
  resourceType: string
  cpus: number
  ram: number
  storageCapacity: number
  vmDiskSize: number
  accruedCost: number
  date: string
  cpuUtilization: number
  memoryUtilization: number
  networkIn: number
  networkOut: number

  constructor(data) {
    this.instanceId = data.instanceId
    this.cloudProvider = data.cloudProvider
    this.region = data.region
    this.instanceType = data.instanceType
    this.resourceType = data.resourceType
    this.cpus = data.cpus
    this.ram = data.ram
    this.storageCapacity = data.storageCapacity
    this.vmDiskSize = data.vmDiskSize
    this.accruedCost = data.accruedCost
    this.date = data.date
    this.cpuUtilization = data.cpuUtilization
    this.memoryUtilization = data.memoryUtilization
    this.networkIn = data.networkIn
    this.networkOut = data.networkOut
  }
}

class vlResource {
  volumeId: string
  cloudProvider: CloudProvider
  region: string
  instanceType: string
  resourceType: string
  storageCapacity: number
  accruedCost: number
  date: string
  readIOPs: number
  writeIOPs: number
  storageUtilization: number

  constructor(data) {
    this.volumeId = data.volumeId
    this.cloudProvider = data.cloudProvider
    this.region = data.region
    this.instanceType = data.instanceType
    this.resourceType = data.resourceType
    this.storageCapacity = data.storageCapacity
    this.accruedCost = data.accruedCost
    this.date = data.date
    this.storageUtilization = data.storageUtilization
    this.readIOPs = data.readIOPs
    this.writeIOPs = data.writeIOPs
  }
}

class lbResource {
  lbId: string
  cloudProvider: CloudProvider
  region: string
  instanceType: string
  resourceType: string
  accruedCost: number
  date: string
  networkIn: number
  networkOut: number
  maxNetworkTrafficCapacity: number
  maxAllowedBandwidth: number
  hits: number

  constructor(data) {
    this.lbId = data.lbId
    this.cloudProvider = data.cloudProvider
    this.region = data.region
    this.instanceType = data.instanceType
    this.resourceType = data.resourceType
    this.accruedCost = data.accruedCost
    this.date = data.date
    this.networkIn = data.networkIn
    this.networkOut = data.networkOut
    this.maxNetworkTrafficCapacity = data.maxNetworkTrafficCapacity
    this.maxAllowedBandwidth = data.maxAllowedBandwidth
    this.hits = data.hits
  }
}

const caculatedAccruedCost = (data) => {
  const mapSum = {}
  for (const item of data) {
    // Create key with month and instanceId
    // Example: 2021-01-i-asdfasdf
    // Count sum of accruedCost base on key (only work with sorted data by date)
    const key = `${item.date.substring(0, 7)}-${item.instanceId}`
    if (!mapSum[key]) {
      mapSum[key] = 0
    }
    mapSum[key] += item.accruedCost
    item.accruedCost = mapSum[key]
  }
  return data
}
