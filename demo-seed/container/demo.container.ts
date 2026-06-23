import { v4 as uuid } from 'uuid'
import {
  CloudProvider,
  ContainerType,
  PrismaClient,
  ResourceDataState,
  TagType,
} from '@prisma/client'
import { PrismaClient as PrismaClientK8S } from '../../prisma/generated/k8s-client'
import { randomBytes } from 'crypto'
import HelperIntegration, {
  DEMO_ADMIN_ID,
  DEMO_ORG_ID,
  RESOURCE_NAME,
} from '../helper/integration.helper'
import { CONTAINER_SEED, CONTAINER_RESOURCE } from './container.seed'
import { RESOURCE_CATEGORY_IDS } from '../../src/common/constants/data-seed.constant'
import { ResourceTypeEnum } from '../../src/common/enums/resource-types.enum'
import { CostTypesEnum } from '../../src/common/enums/cost-types.enum'
import { CostDailyUncheckedCreateInput } from '../../src/@generated/prisma-nestjs-graphql/cost-daily/cost-daily-unchecked-create.input'
import { VARIANT_SEED_ANOTHER } from '../providers/variant.seed'

const moment = require('moment')
const _ = require('lodash')

const ARRAY_ZONE = ['a', 'b', 'c', 'd', 'e', 'f']
const prisma = new PrismaClient()
const prismaK8s = new PrismaClientK8S()

async function main() {
  const integrations = await prisma.integration.findMany({
    where: {
      orgId: DEMO_ORG_ID,
      userId: DEMO_ADMIN_ID,
      isDeleted: false,
      provider: {
        in: ['AWS', 'GCP', 'AZURE'],
      },
    },
  })
  if (integrations.length) {
    await createOrgTagConditon(integrations[0])
    for (let i = 0; i < integrations.length; i++) {
      const integration = integrations[i]
      console.log(`=============${integration.name}-START==================`)
      await generateAssets(integration)
      await syncToK8sDb(integration)
      await pullCostDaily(integration)
      await pullCostContainer(integration)
      await addTag(integration)
      console.log(`=============${integration.name}-END==================`)
    }
  } else {
    throw new Error('Dont exist integration accounts in DEMO tenant')
  }
}

async function createOrgTagConditon(integration) {
  // organization_tag_condition
  const orgTagData: any = {
    orgId: integration.orgId,
    name: 'PRODUCTION_TAG',
    description:
      'If the resources have some tags or labels related to this condition. It will be the resource for the Production environment',
    condition: 'SOME',
  }
  const orgTag = await prisma.organizationTagCondition.create({
    data: orgTagData,
  })

  const tagData: any = {
    orgId: integration.orgId,
    type: TagType.AUTO_DISCOVERY,
    key: 'env',
    value: 'production',
    organizationTagConditionId: orgTag.id,
  }

  await prisma.tag.create({
    data: tagData,
  })
}

async function addTag(integration) {
  const tagProduction = await prisma.tag.findFirst({
    where: {
      orgId: integration.orgId,
      key: 'env',
      value: 'production',
    },
  })
  // 25% untags
  const resources = await prisma.resourceData.findMany({
    where: {
      jobInfo: {
        integrationId: integration.id,
      },
      isDeleted: false,
    },
  })

  // 75% tags
  const count = Math.ceil(resources.length * 0.75)
  // 88% production
  const production = Math.ceil(resources.length * 0.88)
  console.log({
    describe: '_addTag',
    integration: integration.name,
    count: count,
    production: production,
  })
  for (let i = 0; i < count; i++) {
    const resource = resources[i]
    const tagData: any = {
      orgId: integration.orgId,
      type: TagType.AUTO_DISCOVERY,
      key: 'name',
      value: resource.name,
    }

    const tag = await prisma.tag.create({
      data: tagData,
    })

    const tagMapping: any = {
      resourceDataId: resource.id,
      tagId: tag.id,
    }
    await prisma.tagMapping.create({
      data: tagMapping,
    })

    if (i < production) {
      const tagMapping: any = {
        resourceDataId: resource.id,
        tagId: tagProduction.id,
      }
      await prisma.tagMapping.create({
        data: tagMapping,
      })
    }
  }
}

async function syncToK8sDb(integration) {
  const clusters = await prisma.container.findMany({
    where: {
      resourceData: {
        jobInfo: {
          integrationId: integration.id,
          resourceType: {
            name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
          },
        },
        isDeleted: false,
      },
    },
    include: {
      resourceData: true,
    },
  })
  const provider = integration.provider
  for (let i = 0; i < clusters.length; i++) {
    const cluster = clusters[i]
    const clusterK8sData = {
      cloudId: cluster.resourceData.cloudId,
      integrationId: integration.id,
      cloudverseId: cluster.resourceDataId,
      orgId: integration.orgId,
      name: cluster.name,
      provider: provider,
    }
    const clusterK8s = await prismaK8s.k8sCluster.create({
      data: clusterK8sData,
    })

    // NODE
    const nodes = await prisma.containerNode.findMany({
      where: {
        containerId: cluster.id,
      },
    })

    const nodeK8sToDb = []
    for (let j = 0; j < nodes.length; j++) {
      const node = nodes[j]
      const nodeK8sData: any = {
        name: node.name,
        clusterId: clusterK8s.id,
        cpuCapacity: 4000,
        memCapacity: 16038021120000,
      }
      nodeK8sToDb.push(nodeK8sData)
    }
    await prismaK8s.k8sNode.createMany({
      data: nodeK8sToDb,
      skipDuplicates: true,
    })

    // NAMESPACE
    const namespaces = await prisma.containerNamespace.findMany({
      where: {
        containerId: cluster.id,
      },
    })

    const namespaceK8sToDb = []
    for (let j = 0; j < namespaces.length; j++) {
      const namespace = namespaces[j]
      const namespaceK8sData: any = {
        name: namespace.name,
        clusterId: clusterK8s.id,
        statusPhase: 'Active',
        uid: randomBytes(12).toString('hex'),
      }
      namespaceK8sToDb.push(namespaceK8sData)
    }
    await prismaK8s.k8sNamespace.createMany({
      data: namespaceK8sToDb,
      skipDuplicates: true,
    })

    // POD
    const pods = await prisma.containerPod.findMany({
      where: {
        containerId: cluster.id,
      },
      include: {
        containerNode: true,
        containerNamespace: true,
      },
    })
    const podK8sToDb = []
    for (let j = 0; j < pods.length; j++) {
      const pod = pods[j]
      const nodeOfPod = await prismaK8s.k8sNode.findFirst({
        where: {
          name: pod.containerNode.name,
        },
      })
      const namespaceOfPod = await prismaK8s.k8sNamespace.findFirst({
        where: {
          name: pod.containerNamespace.name,
        },
      })
      const cpuLimits = _.random(500, 1000)
      const memLimits = _.random(1038021120000, 3038021120000)
      const podK8sData: any = {
        name: pod.name,
        type: 'ReplicaSet',
        cpuRequests: _.random(500, cpuLimits),
        memRequests: _.random(838021120000, memLimits),
        cpuLimits: cpuLimits,
        memLimits: memLimits,
        nodeId: nodeOfPod?.id,
        namespaceId: namespaceOfPod?.id,
        clusterId: clusterK8s.id,
        podScheduled: true,
        status: 'Running',
        uid: randomBytes(12).toString('hex'),
      }

      podK8sToDb.push(podK8sData)
    }
    await prismaK8s.k8sPod.createMany({
      data: podK8sToDb,
      skipDuplicates: true,
    })
  }
}

async function generateAssets(integration) {
  const resourceType = await prisma.resourceType.findMany()
  const mapResourceTypeId = {}
  resourceType.forEach((item) => {
    mapResourceTypeId[item.id] = item
  })
  const job = await prisma.jobInfo.findFirst({
    where: {
      integrationId: integration.id,
      resourceType: {
        category: {
          type: 'CLOUD_RESOURCE',
        },
        name: ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
      },
    },
  })

  const jobInstance = await prisma.jobInfo.findFirst({
    where: {
      integrationId: integration.id,
      resourceType: {
        category: {
          type: 'CLOUD_RESOURCE',
        },
        name: ResourceTypeEnum.CE_INSTANCE,
      },
    },
  })

  console.log({
    describe: '_generateAssets',
    job,
    jobInstance,
    integration: integration.name,
  })

  const provider = integration.provider
  const regions = HelperIntegration.getRegions(provider)
  if (job) {
    // CLUSTER
    const totalCluster = 3
    const totalNode = 8
    const totalNamespace = 20
    const totalPod = 20

    for (let i = 0; i < totalCluster; i++) {
      const clusterVariant =
        CONTAINER_SEED[provider][CONTAINER_RESOURCE.CLUSTER]
      const cloudId = getClusterCloudId(provider)
      const regionIdx = randomIdx(regions)
      const regionId = regions[regionIdx]
      const zoneId = `${regionId}-${ARRAY_ZONE[randomIdx(ARRAY_ZONE)]}`
      const data: any = {
        cloudId,
        name: cloudId,
        jobInfoId: job.id,
        variant: {},
        resourceState: 'RUNNING',
        regionId: regionId,
        zoneId: zoneId,
      }
      data.variant = await HelperIntegration.remakeVariant(clusterVariant, data)
      data.resourceCreatedTime = moment().utc().toDate()
      const cluster = await prisma.resourceData.create({ data: data })
      const clusterContainerData = getClusterContainerData(provider, cluster)
      const clusterContainer = await prisma.container.create({
        data: clusterContainerData,
      })
      console.log(1, `${getClusterType(provider)}-cluster-${cloudId}`)
      // NODE
      const nodesToDb = []
      const instanceVariant =
        VARIANT_SEED_ANOTHER[integration.provider][ResourceTypeEnum.CE_INSTANCE]
      for (let j = 0; j < totalNode; j++) {
        const instanceId = getAssetName(ResourceTypeEnum.CE_INSTANCE)
        const instanceToDb: any = {
          cloudId: instanceId,
          name: instanceId,
          jobInfoId: jobInstance.id,
          variant: {},
          resourceState: 'RUNNING',
          regionId: regionId,
          zoneId: zoneId,
        }

        instanceToDb.variant = await HelperIntegration.remakeVariant(
          instanceVariant,
          data,
        )
        instanceToDb.resourceCreatedTime = moment().utc().toDate()
        const instanceResource = await prisma.resourceData.create({
          data: instanceToDb,
        })

        const nodeContainerData: any = getNodeContainerData(
          provider,
          instanceResource,
          clusterContainer.id,
          provider == 'AZURE'
            ? CONTAINER_SEED[provider][CONTAINER_RESOURCE.NODE]
            : undefined,
        )
        nodeContainerData.resourceTypeId = jobInstance.resourceTypeId
        nodesToDb.push(nodeContainerData)
      }
      await prisma.containerNode.createMany({
        data: nodesToDb,
        skipDuplicates: true,
      })
      console.log(
        2,
        `${getClusterType(provider)}-node total: ${nodesToDb.length}`,
      )

      // NAMESPACE
      const namespaceToDb = []
      for (let j = 0; j < totalNamespace; j++) {
        const name = `ns-${randomBytes(12).toString('hex')}`
        const namespaceData = {
          name: `${getClusterType(provider)}-${name}`,
          cloudId: name,
          containerId: clusterContainer.id,
          resourceState: ResourceDataState.RUNNING,
          resourceCreatedTime: moment().toDate(),
        }
        namespaceToDb.push(namespaceData)
      }
      await prisma.containerNamespace.createMany({
        data: namespaceToDb,
        skipDuplicates: true,
      })
      console.log(
        3,
        `${getClusterType(provider)}-namespace total: ${namespaceToDb.length}`,
      )

      // POD
      const namespaces = await prisma.containerNamespace.findMany({
        where: {
          containerId: clusterContainer.id,
          isDeleted: false,
        },
      })
      const nodes = await prisma.containerNode.findMany({
        where: {
          containerId: clusterContainer.id,
          isDeleted: false,
        },
      })
      if (namespaces.length == 20 && nodes.length == 8) {
        const podToDb = []
        for (let j = 0; j < totalPod; j++) {
          const node = nodes[Math.floor(Math.random() * 7)]
          const namespace = namespaces[j]
          const name = `pod-${randomBytes(12).toString('hex')}`
          const podData = {
            name: `${getClusterType(provider)}-${name}`,
            cloudId: name,
            containerId: clusterContainer.id,
            containerNamespaceId: namespace.id,
            containerNodeId: node.id,
            resourceState: ResourceDataState.RUNNING,
            resourceCreatedTime: moment().toDate(),
            isScheduled: true,
          }
          podToDb.push(podData)
        }

        await prisma.containerPod.createMany({
          data: podToDb,
          skipDuplicates: true,
        })

        console.log(
          4,
          `${getClusterType(provider)}-pod total: ${podToDb.length}`,
        )
      }
    }
  }
}
function getClusterType(provider) {
  if (provider == 'AWS') {
    return 'eks'
  } else if (provider == 'GCP') {
    return 'gke'
  } else if (provider == 'AZURE') {
    return 'aks'
  }
  return ''
}

function getCeMachineTypeName(vmMachineType) {
  return vmMachineType?.split('/').slice(-1)[0] ?? ''
}

function getNodeContainerData(
  provider,
  resource,
  containerId,
  containerVariant?,
) {
  let dataContainer
  switch (provider) {
    case CloudProvider.GCP: {
      dataContainer = {
        containerId: containerId,
        variant: resource.variant,
        cloudId: resource.cloudId,
        name: resource.name,
        isDeleted: resource.isDeleted,
        accruedCost: resource.accruedCost,
        resourceTypeId: resource.id,
        instanceType:
          getCeMachineTypeName(resource.variant.machineType) || undefined,
      }
      break
    }

    case CloudProvider.AZURE: {
      dataContainer = {
        name: resource.name,
        cloudId: resource.cloudId,
        containerId: containerId,
        variant: containerVariant ? containerVariant : resource.variant,
        accruedCost: resource.accruedCost,
        isDeleted: resource.isDeleted,
        resourceTypeId: resource.id,
        instanceType: containerVariant
          ? containerVariant?.metadata?.labels?.[
              'beta.kubernetes.io/instance-type'
            ]
          : '',
      }
      break
    }
    case CloudProvider.AWS: {
      dataContainer = {
        name: resource.name,
        cloudId: resource.cloudId,
        containerId: containerId,
        variant: resource.variant,
        accruedCost: resource.accruedCost,
        isDeleted: resource.isDeleted,
        resourceTypeId: resource.id,
        instanceType: resource.variant['InstanceType'],
      }
      break
    }
    default:
      break
  }
  return dataContainer
}

function getClusterContainerData(provider, resource) {
  let dataContainer
  switch (provider) {
    case CloudProvider.GCP: {
      dataContainer = {
        name: resource.name,
        variant: resource.variant,
        isDeleted: resource.isDeleted,
        resourceDataId: resource.id,
        clusterIpv4Cidr: resource?.variant?.clusterIpv4Cidr,
        autoScaling: !_.isEmpty(resource?.variant?.autoscaling),
        autopilot: !!resource?.variant?.autopilot?.enabled,
        version: resource?.variant.initialClusterVersion,
        type: ContainerType.GKE,
      }
      break
    }

    case CloudProvider.AZURE: {
      dataContainer = {
        name: resource.name,
        variant: resource.variant,
        isDeleted: resource.isDeleted,
        resourceDataId: resource.id,
        clusterIpv4Cidr: resource?.variant.networkProfile?.serviceCidr,
        autoScaling: false, // AZURE doesn't have this field
        autopilot: false, // AZURE doesn't have this field
        version: resource?.variant.currentKubernetesVersion,
        type: ContainerType.AKS,
      }
      break
    }
    case CloudProvider.AWS: {
      // Copy data from ResourceData to Container
      dataContainer = {
        name: resource.name,
        variant: resource.variant,
        isDeleted: resource.isDeleted,
        resourceDataId: resource.id,
        clusterIpv4Cidr:
          resource?.variant?.kubernetesNetworkConfig?.serviceIpv4Cidr,
        version: resource?.variant?.version,
        autoScaling:
          resource?.variant?.tags['k8s.io/cluster-autoscaler/enabled'] ===
          'true',
        autopilot: undefined, // TODO: check it
        type: ContainerType.EKS,
      }
      break
    }
    default:
      break
  }
  return dataContainer
}

function getClusterCloudId(provider) {
  switch (provider) {
    case 'AWS':
      return `arn:aws:eks:ap-southeast-1:507480834015:cluster/eks-cluster-${randomBytes(
        12,
      ).toString('hex')}`
    case 'GCP':
      return `gke-${randomBytes(12).toString('hex')}`
    case 'AZURE':
      return `/subscriptions/bdce689c-da06-435e-8c1a-78d5cd95db33/resourcegroups/cloudverse-dev/providers/Microsoft.ContainerService/managedClusters/aks-${randomBytes(
        12,
      ).toString('hex')}`
    default:
      break
  }
}

function getAssetName(assetName) {
  return `${RESOURCE_NAME[assetName]}-${randomBytes(12).toString('hex')}`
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
          resourceType: {
            name: {
              in: [
                ResourceTypeEnum.CE_INSTANCE,
                ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
              ],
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

    if (resourceData.length) {
      for (let i = 0; i < resourceData.length; i++) {
        const resource = resourceData[i]
        // daily cost
        const options = []
        for (let j = 0; j < 30; j++) {
          const date = moment()
            .subtract(j, 'days')
            .format('YYYY-MM-DD 00:00:00')

          let amount = amountContainerRandom()
          if (
            resource.jobInfo.resourceType.name ==
            ResourceTypeEnum.CONTAINER_K8S_CLUSTER
          ) {
            amount = amountRandom(j, integration.provider)
          }
          const option: CostDailyUncheckedCreateInput = {
            cloudId: resource.cloudId,
            jobInfoId: job.id,
            startDate: moment(date).utc().toDate(),
            endDate: moment(date).utc().toDate(),
            amount: amount,
            amountInUsd: amount,
            currencyUnit: 'USD',
          }
          options.push(option)
        }
        await prisma.costDaily.createMany({
          data: options,
          skipDuplicates: true,
        })
        console.log(`Cost for ${resource.cloudId}`)
      }
    }
  }
}

async function pullCostContainer(integration) {
  const pods = await prismaK8s.k8sPod.findMany({
    where: {
      k8sCluster: {
        integrationId: integration.id,
        isDeleted: false,
      },
      isDeleted: false,
    },
    include: {
      k8sNamespace: true,
    },
  })
  for (let i = 0; i < pods.length; i++) {
    const pod = pods[i]
    const podsCost = []
    const podsUtilization = []
    const namespacesCost = []

    for (let j = 0; j < 30 * 24; j++) {
      const costCPU = _.random(0.2, 1)
      const costRam = _.random(0.1, 0.6)
      const startTime = moment().subtract(j, 'hour').utc().toDate()
      const podCostData: any = {
        cpuCost: costCPU,
        cpuEfficiency: 0,
        efficiency: 0,
        gpuCost: 0,
        ramCost: costRam,
        ramEfficiency: 0,
        pvCost: 0,
        networkCost: 0,
        sharedCost: 0,
        totalCost: costCPU + costRam,
        podId: pod.id,
        startTime: startTime,
        endTime: startTime,
        externalCost: 0,
        cpuCoreUsageAverage: 0,
        cpuCoreRequestAverage: 0,
        ramByteUsageAverage: 0,
        ramByteRequestAverage: 0,
      }
      podsCost.push(podCostData)
      const podUtilizationData: any = {
        cpu: _.random(300, 800),
        mem: _.random(1010192978724, 4038184254029),
        createdAt: startTime,
        k8sPodId: pod.id,
      }
      podsUtilization.push(podUtilizationData)

      const namespaceCostData: any = {
        cpuCost: costCPU,
        cpuEfficiency: 0,
        efficiency: 0,
        gpuCost: 0,
        ramCost: costRam,
        ramEfficiency: 0,
        pvCost: 0,
        networkCost: 0,
        sharedCost: 0,
        totalCost: costCPU + costRam,
        namespaceId: pod.k8sNamespace.id,
        startTime: startTime,
        endTime: startTime,
        externalCost: 0,
        cpuCoreUsageAverage: 0,
        cpuCoreRequestAverage: 0,
        ramByteUsageAverage: 0,
        ramByteRequestAverage: 0,
      }
      namespacesCost.push(namespaceCostData)
    }
    console.log({
      describe: '_PodCost',
      integration: integration.name,
      count: podsCost.length,
    })
    await prismaK8s.k8sPodCost.createMany({
      data: podsCost,
      skipDuplicates: true,
    })
    console.log({
      describe: '_PodUtilization',
      integration: integration.name,
      count: podsUtilization.length,
    })
    await prismaK8s.k8sPodUtilization.createMany({
      data: podsUtilization,
      skipDuplicates: true,
    })
    console.log({
      describe: '_NamespaceCost',
      integration: integration.name,
      count: namespacesCost.length,
    })
    await prismaK8s.k8sNamespaceCost.createMany({
      data: namespacesCost,
      skipDuplicates: true,
    })
  }
}
function randomData(from, to, float = true) {
  return +_.random(from, to, float).toFixed(2)
}

function randomIdx(arr) {
  return Math.floor(Math.random() * arr.length)
}

function amountRandom(idx, provider) {
  if (provider == 'AWS') {
    if (idx >= 0 && idx < 10) {
      return randomData(50, 70, true)
    } else if (idx >= 10 && idx < 20) {
      return randomData(40, 70, true)
    } else if (idx >= 20 && idx < 30) {
      return randomData(20, 30, true)
    } else if (idx >= 30 && idx < 40) {
      return randomData(23, 30, true)
    } else if (idx >= 40 && idx < 50) {
      return randomData(40, 50, true)
    } else if (idx >= 60 && idx < 70) {
      return randomData(40, 50, true)
    } else if (idx >= 70 && idx < 80) {
      return randomData(5, 10, true)
    } else if (idx >= 80 && idx < 90) {
      return randomData(5, 10, true)
    }
  }

  if (provider == 'GCP') {
    if (idx >= 0 && idx < 10) {
      return randomData(50, 70, true)
    } else if (idx >= 10 && idx < 20) {
      return randomData(40, 70, true)
    } else if (idx >= 20 && idx < 30) {
      return randomData(30, 35, true)
    } else if (idx >= 30 && idx < 40) {
      return randomData(23, 30, true)
    } else if (idx >= 40 && idx < 50) {
      return randomData(20, 30, true)
    } else if (idx >= 60 && idx < 70) {
      return randomData(1, 10, true)
    } else if (idx >= 70 && idx < 80) {
      return randomData(30, 40, true)
    } else if (idx >= 80 && idx < 90) {
      return randomData(50, 60, true)
    }
  }

  if (provider == 'DO') {
    if (idx >= 0 && idx < 10) {
      return randomData(35, 40, true)
    } else if (idx >= 10 && idx < 20) {
      return randomData(35, 40, true)
    } else if (idx >= 20 && idx < 30) {
      return randomData(30, 35, true)
    } else if (idx >= 30 && idx < 40) {
      return randomData(23, 30, true)
    } else if (idx >= 40 && idx < 50) {
      return randomData(20, 30, true)
    } else if (idx >= 60 && idx < 70) {
      return randomData(1, 10, true)
    } else if (idx >= 70 && idx < 80) {
      return randomData(30, 40, true)
    } else if (idx >= 80 && idx < 90) {
      return randomData(70, 80, true)
    }
  }

  if (provider == 'ALC') {
    if (idx >= 0 && idx < 10) {
      return randomData(10, 30, true)
    } else if (idx >= 10 && idx < 20) {
      return randomData(10, 20, true)
    } else if (idx >= 20 && idx < 30) {
      return randomData(30, 35, true)
    } else if (idx >= 30 && idx < 40) {
      return randomData(30, 40, true)
    } else if (idx >= 40 && idx < 50) {
      return randomData(60, 70, true)
    } else if (idx >= 60 && idx < 70) {
      return randomData(60, 70, true)
    } else if (idx >= 70 && idx < 80) {
      return randomData(60, 70, true)
    } else if (idx >= 80 && idx < 90) {
      return randomData(70, 80, true)
    }
  }

  if (provider == 'TCC') {
    if (idx >= 0 && idx < 10) {
      return randomData(20, 80, true)
    } else if (idx >= 10 && idx < 20) {
      return randomData(20, 50, true)
    } else if (idx >= 20 && idx < 30) {
      return randomData(40, 45, true)
    } else if (idx >= 30 && idx < 40) {
      return randomData(50, 60, true)
    } else if (idx >= 40 && idx < 50) {
      return randomData(20, 30, true)
    } else if (idx >= 60 && idx < 70) {
      return randomData(20, 30, true)
    } else if (idx >= 70 && idx < 80) {
      return randomData(40, 40, true)
    } else if (idx >= 80 && idx < 90) {
      return randomData(40, 50, true)
    }
  }

  if (provider == 'HUAWEI') {
    if (idx >= 0 && idx < 10) {
      return randomData(50, 90, true)
    } else if (idx >= 10 && idx < 20) {
      return randomData(40, 70, true)
    } else if (idx >= 20 && idx < 30) {
      return randomData(20, 65, true)
    } else if (idx >= 30 && idx < 40) {
      return randomData(23, 55, true)
    } else if (idx >= 40 && idx < 50) {
      return randomData(12, 30, true)
    } else if (idx >= 60 && idx < 70) {
      return randomData(12, 30, true)
    } else if (idx >= 70 && idx < 80) {
      return randomData(1, 20, true)
    } else if (idx >= 80 && idx < 90) {
      return randomData(1, 30, true)
    }
  }

  return randomData(0.5, 70, true)
}

function amountContainerRandom() {
  return randomData(70, 200, true)
}

main()
  .catch(async (e) => {
    console.error(e)
  })
  .finally(async () => {
    await prisma.$disconnect()
    process.exit(1)
  })
