import _ from 'lodash'
import { ResourceTypeEnum } from '../../common/enums/resource-types.enum'
import { ResourceDrilldown, ResourceType } from '@prisma/client'
import { ResourceDrilldownMappingCreateInterface } from '@modules/resource-drilldown/interfaces/resource-drilldown-mapping-create.interface'

export enum ResourceDrilldownTypeEnum {
  // compute
  COMPUTE = 'COMPUTE',
  VM = 'VM',
  CONTAINER = 'CONTAINER',
  // Compute_VM - Pricing mode
  VM_ON_DEMAND = 'VM_ON_DEMAND',
  VM_SPOT = 'VM_SPOT',
  VM_RESERVED = 'VM_RESERVED',
  // storage
  STORAGE = 'STORAGE',
  BLOCK_STORAGE = 'BLOCK_STORAGE',
  FILE_STORAGE = 'FILE_STORAGE',
  OBJECT_STORAGE = 'OBJECT_STORAGE',
  // network
  NETWORK = 'NETWORK',
  VPC = 'VPC',
  LOAD_BALANCER = 'LOAD_BALANCER',
  NETWORK_INTERFACE = 'NETWORK_INTERFACE',
  IP_ADDRESS = 'IP_ADDRESS',
  FIREWALL = 'FIREWALL',
  VPN = 'VPN',
  // paas
  ALL_DATABASES = 'ALL_DATABASES',
  PAAS = 'PAAS',
  AWS_MQ = 'AWS_MQ',
  AWS_ELASTIC_BEANSTALK = 'AWS_ELASTIC_BEANSTALK',
  AWS_ELASTICACHE = 'AWS_ELASTICACHE',
  // rest
  // TBD: Elemental Media Services
  REST = 'REST', // https://cloudverse.atlassian.net/browse/MCP-4149
}

type ResourceDrilldownLevelType = {
  type: ResourceDrilldownTypeEnum
  name: string
  children?: Array<ResourceDrilldownLevelType>
}

const RESOURCE_DRILLDOWN_STRUCTURE: Array<ResourceDrilldownLevelType> = [
  {
    type: ResourceDrilldownTypeEnum.COMPUTE,
    name: 'Compute',
    children: [
      {
        type: ResourceDrilldownTypeEnum.VM,
        name: 'VMs',
        children: [
          {
            type: ResourceDrilldownTypeEnum.VM_ON_DEMAND,
            name: 'On Demand',
          },
          {
            type: ResourceDrilldownTypeEnum.VM_SPOT,
            name: 'Spot',
          },
          {
            type: ResourceDrilldownTypeEnum.VM_RESERVED,
            name: 'Reserved',
          },
        ],
      },
      {
        type: ResourceDrilldownTypeEnum.CONTAINER,
        name: 'Containers',
      },
    ],
  },
  {
    type: ResourceDrilldownTypeEnum.STORAGE,
    name: 'Storage',
    children: [
      {
        type: ResourceDrilldownTypeEnum.BLOCK_STORAGE,
        name: 'Block',
      },
      {
        type: ResourceDrilldownTypeEnum.FILE_STORAGE,
        name: 'File',
      },
      {
        type: ResourceDrilldownTypeEnum.OBJECT_STORAGE,
        name: 'Object',
      },
    ],
  },
  {
    type: ResourceDrilldownTypeEnum.NETWORK,
    name: 'Network',
    children: [
      {
        type: ResourceDrilldownTypeEnum.VPC,
        name: 'VPCs',
      },
      {
        type: ResourceDrilldownTypeEnum.LOAD_BALANCER,
        name: 'Load Balancers',
      },
      {
        type: ResourceDrilldownTypeEnum.NETWORK_INTERFACE,
        name: 'Network Interface',
      },
      {
        type: ResourceDrilldownTypeEnum.IP_ADDRESS,
        name: 'IP Address',
      },
      {
        type: ResourceDrilldownTypeEnum.FIREWALL,
        name: 'Firewalls',
      },
      {
        type: ResourceDrilldownTypeEnum.VPN,
        name: 'VPN Connections',
      },
    ],
  },
  {
    type: ResourceDrilldownTypeEnum.PAAS,
    name: 'PaaS',
    children: [
      {
        type: ResourceDrilldownTypeEnum.ALL_DATABASES,
        name: 'Databases',
      },
      {
        type: ResourceDrilldownTypeEnum.AWS_MQ,
        name: 'AWS MQ',
      },
      {
        type: ResourceDrilldownTypeEnum.AWS_ELASTIC_BEANSTALK,
        name: 'AWS Elastic Beanstalk',
      },
      {
        type: ResourceDrilldownTypeEnum.AWS_ELASTICACHE,
        name: 'AWS ElastiCache',
      },
    ],
  },
]

type TResourceDrilldownResourceTypeMap = Record<string, string[]>

const RESOURCE_DRILLDOWN_RESOURCE_TYPE_MAP: TResourceDrilldownResourceTypeMap =
  {
    // Compute resources type
    [ResourceDrilldownTypeEnum.VM]: [
      ResourceTypeEnum.CE_INSTANCE,
      ResourceTypeEnum.CE_SPOT_INSTANCE,
      ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ],
    [ResourceDrilldownTypeEnum.CONTAINER]: [
      ResourceTypeEnum.CONTAINER_K8S_NODE,
      ResourceTypeEnum.CONTAINER_K8S_CLUSTER,
      ResourceTypeEnum.CONTAINER_REGISTRY,
    ],
    // Storage resources type
    [ResourceDrilldownTypeEnum.BLOCK_STORAGE]: [
      ResourceTypeEnum.STORAGE_TABLE,
      ResourceTypeEnum.STORAGE_GLACIER_VAULT,
    ],
    [ResourceDrilldownTypeEnum.FILE_STORAGE]: [
      ResourceTypeEnum.STORAGE_FILE,
      ResourceTypeEnum.STORAGE_DATA_SHARE,
    ],
    [ResourceDrilldownTypeEnum.OBJECT_STORAGE]: [
      ResourceTypeEnum.STORAGE_OBJECT,
      ResourceTypeEnum.STORAGE_BLOB,
    ],
    // Network resources type
    [ResourceDrilldownTypeEnum.VPC]: [ResourceTypeEnum.CE_NETWORK],
    [ResourceDrilldownTypeEnum.LOAD_BALANCER]: [
      ResourceTypeEnum.CE_LOAD_BALANCER,
      ResourceTypeEnum.CE_LOAD_BALANCER_NETWORK,
    ],
    [ResourceDrilldownTypeEnum.NETWORK_INTERFACE]: [
      ResourceTypeEnum.CE_NETWORK_INTERFACE,
    ],
    [ResourceDrilldownTypeEnum.IP_ADDRESS]: [
      ResourceTypeEnum.CE_ELASTIC_IP,
      ResourceTypeEnum.CE_LOAD_BALANCER_ELASTIC_IP,
    ],
    [ResourceDrilldownTypeEnum.FIREWALL]: [
      ResourceTypeEnum.CE_FIREWALL,
      ResourceTypeEnum.NETWORK_WEB_APPLICATION_FIREWALL,
    ],
    [ResourceDrilldownTypeEnum.VPN]: [],
    // Database resources type
    [ResourceDrilldownTypeEnum.ALL_DATABASES]: [
      // SQL DBs
      ResourceTypeEnum.DB_SQL,
      ResourceTypeEnum.DB_SQL_DATABASE,
      ResourceTypeEnum.DB_MYSQL,
      ResourceTypeEnum.DB_POSTGRESQL,
      ResourceTypeEnum.DB_RDS,
      ResourceTypeEnum.DB_RDS_INSTANCE,
      ResourceTypeEnum.DB_RDS_RESERVED_INSTANCE,
      ResourceTypeEnum.DB_GAUSSDB,
      ResourceTypeEnum.DB_INFLUX,
      ResourceTypeEnum.BIGQUERY_TABLE,
      ResourceTypeEnum.BIGQUERY_DATASET,
      // No SQL DBs
      ResourceTypeEnum.DB_UGO_EVALUATION_PROJECT,
      ResourceTypeEnum.DB_REDIS,
      ResourceTypeEnum.DB_MONGO,
      ResourceTypeEnum.DB_COSMOSDB,
      ResourceTypeEnum.DB_CASSANDRA,
      ResourceTypeEnum.DB_DYNAMODB_TABLE,
      // Object-Relational databases
      // Graph databases
      // Time-series databases
      // In-memory databases
    ],
    // PaaS resources type
    [ResourceDrilldownTypeEnum.AWS_MQ]: [ResourceTypeEnum.MQ_BROKER],
    [ResourceDrilldownTypeEnum.AWS_ELASTIC_BEANSTALK]: [
      ResourceTypeEnum.ELASTIC_BEANSTALK,
    ],
    [ResourceDrilldownTypeEnum.AWS_ELASTICACHE]: [
      ResourceTypeEnum.DB_ELASTICACHE,
    ],
  }

const RESOURE_DRILLDOWN_RESOURCE_TYPE_LEVEL3_MAP: TResourceDrilldownResourceTypeMap =
  {
    [ResourceDrilldownTypeEnum.VM_ON_DEMAND]: [ResourceTypeEnum.CE_INSTANCE],
    [ResourceDrilldownTypeEnum.VM_SPOT]: [ResourceTypeEnum.CE_SPOT_INSTANCE],
    [ResourceDrilldownTypeEnum.VM_RESERVED]: [
      ResourceTypeEnum.CE_RESERVED_INSTANCE,
    ],
  }

export namespace ResourceDrilldownSeed {
  export function genResourceDrilldownSeedData() {
    let nextId = 0
    return (function seed(
      resourceDrilldownStructure: Array<ResourceDrilldownLevelType> | null,
      level: number = 1,
      parentId: number = 0,
    ): ResourceDrilldown[] {
      const seedData: ResourceDrilldown[] = []
      resourceDrilldownStructure.forEach((drilldown, index) => {
        seedData.push({
          id: ++nextId,
          parentId: parentId,
          type: drilldown.type,
          name: drilldown.name,
          position: index + 1,
        })
        if (drilldown.children) {
          seedData.push(...seed(drilldown.children, level + 1, nextId))
        }
      })
      return seedData
    })(RESOURCE_DRILLDOWN_STRUCTURE)
  }

  export function genDrilldownMappingLevel2(
    drilldownByType: _.Dictionary<ResourceDrilldown>,
    resourceTypeByTypeName: _.Dictionary<ResourceType>,
    resourceDrilldownResourceTypeMap: typeof RESOURCE_DRILLDOWN_RESOURCE_TYPE_MAP,
    invalidDrilldownTypes: string[],
  ) {
    const result: ResourceDrilldownMappingCreateInterface[] = []
    Object.keys(resourceDrilldownResourceTypeMap).forEach((drilldownType) => {
      const drilldown = drilldownByType[drilldownType]
      if (drilldown) {
        const resourceTypeList: string[] =
          resourceDrilldownResourceTypeMap[drilldownType]

        for (const resourceType of resourceTypeList) {
          result.push({
            resourceTypeId: resourceTypeByTypeName[resourceType].id,
            resourceDrilldownId: drilldown.id,
          })
        }
      } else {
        invalidDrilldownTypes.push(drilldownType)
      }
    })
    return result
  }

  export function genResourceDrilldownMappingSeedData(
    resourceDrilldowns: ResourceDrilldown[] = [],
    resourceTypes: ResourceType[] = [],
  ) {
    const result: ResourceDrilldownMappingCreateInterface[] = []
    const drilldownByType = _.keyBy(resourceDrilldowns, 'type')
    const resourceTypeByTypeName = _.keyBy(resourceTypes, 'name')
    const invalidDrilldownTypes: string[] = []

    // ? Mapping for level 3
    result.push(
      ...genDrilldownMappingLevel2(
        drilldownByType,
        resourceTypeByTypeName,
        RESOURE_DRILLDOWN_RESOURCE_TYPE_LEVEL3_MAP,
        invalidDrilldownTypes,
      ),
    )

    // ? Mapping for level 2
    result.push(
      ...genDrilldownMappingLevel2(
        drilldownByType,
        resourceTypeByTypeName,
        RESOURCE_DRILLDOWN_RESOURCE_TYPE_MAP,
        invalidDrilldownTypes,
      ),
    )

    // ? Mapping for level 1
    const level1DrilldownTypes = RESOURCE_DRILLDOWN_STRUCTURE.map((rd) => ({
      [rd.type]: rd.children?.map((child) => child.type) || [],
    }))

    const drilldownResourceTypeMapLevel1 = level1DrilldownTypes.reduce(
      (obj, drilldownTypes) => {
        const level1DrilldownType = Object.keys(drilldownTypes)[0]
        const level2DrilldownTypes = Object.values(drilldownTypes)[0]

        return {
          ...obj,
          [level1DrilldownType]: level2DrilldownTypes.reduce((arr, x) => {
            return [...arr, ...RESOURCE_DRILLDOWN_RESOURCE_TYPE_MAP[x]]
          }, []),
        }
      },
      {},
    )

    result.push(
      ...genDrilldownMappingLevel2(
        drilldownByType,
        resourceTypeByTypeName,
        drilldownResourceTypeMapLevel1,
        invalidDrilldownTypes,
      ),
    )
    return result
  }
}
