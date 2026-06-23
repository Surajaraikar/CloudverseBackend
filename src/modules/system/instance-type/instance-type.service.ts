import { DescribeRegionsCommand, EC2Client } from '@aws-sdk/client-ec2'
import { ComputeManagementClient } from '@azure/arm-compute'
import { SubscriptionClient } from '@azure/arm-resources-subscriptions'
import { ClientSecretCredential } from '@azure/identity'
import { MachineTypesClient } from '@google-cloud/compute'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AwsUtils, AzureUtils } from '../../../utils'
import { PrismaService } from '../../prisma/prisma.service'
import { azurePrice } from './price/azure'
import { gcpPrice } from './price/gcp'
import { InstanceTypeMappingType } from './types/instance-type'
import _ from 'lodash'

import {
  PricingClient,
  GetProductsCommand,
  FilterType,
} from '@aws-sdk/client-pricing'

import { LazyJsonString } from '@smithy/smithy-client'

const CHUNK = 30000
@Injectable()
export class InstanceTypeService {
  constructor(private readonly prisma: PrismaService) {}

  private logger = new Logger(InstanceTypeService.name)

  async syncInstanceType() {
    // Split job to avoid out of memory
    await this.syncAwsInstanceType()
    await this.syncGcpInstanceType()
    await this.syncAzureInstanceType()
  }
  async syncAwsInstanceType() {
    this.logger.log('Start sync AWS instance type')
    try {
      const aws = await this.getAWS()
      await this.syncInstanceTypeByProvider(aws, CloudProvider.AWS, [])
    } catch (e) {
      this.logger.warn(e)
    }
  }
  async syncGcpInstanceType() {
    this.logger.log('Start sync GCP instance type')
    try {
      const gcp = await this.getGCP()
      await this.syncInstanceTypeByProvider(gcp, CloudProvider.GCP, gcpPrice)
    } catch (e) {
      this.logger.warn(e)
    }
  }
  async syncAzureInstanceType() {
    this.logger.log('Start sync AZURE instance type')
    try {
      const azure = await this.getAZURE()
      await this.syncInstanceTypeByProvider(
        azure,
        CloudProvider.AZURE,
        azurePrice,
      )
    } catch (e) {
      this.logger.warn(e)
    }
  }

  async syncInstanceTypeByProvider(
    instanceTypes,
    provider: CloudProvider,
    costData,
  ) {
    const costMapping = {}
    for (const item of costData) {
      const key = this.buildKeyToMapInstanceType(
        CloudProvider[item.provider],
        item.name,
        item.regionId,
      )
      costMapping[key] = item.hourlyCost
    }
    const typeMap: { [key: string]: InstanceTypeMappingType } = {}

    for (const item of instanceTypes) {
      const key = this.buildKeyToMapInstanceType(
        CloudProvider[item.provider],
        item.name,
        item.regionId,
        item.operatingSystem,
        item.tenancy,
      )
      typeMap[key] = {
        ...item,
        hourlyCost: costMapping[key] || item.hourlyCost,
      }
    }

    // Instance type already exists
    const existingInstanceTypes =
      await this.prisma.instanceTypeMapping.findMany({
        where: {
          provider: provider,
        },
        select: {
          id: true,
          name: true,
          regionId: true,
          provider: true,
          cpu: true,
          memory: true,
          hourlyCost: true,
          operatingSystem: true,
          tenancy: true,
        },
      })

    const dbTypeMap: { [key: string]: InstanceTypeMappingType } = {}
    for (const item of existingInstanceTypes) {
      const key = this.buildKeyToMapInstanceType(
        CloudProvider[item.provider],
        item.name,
        item.regionId,
        item.operatingSystem,
        item.tenancy,
      )
      dbTypeMap[key] = {
        id: item.id,
        name: item.name,
        provider: CloudProvider[item.provider],
        regionId: item.regionId,
        cpu: item.cpu,
        memory: item.memory,
        hourlyCost: item.hourlyCost,
        operatingSystem: item.operatingSystem,
        tenancy: item.tenancy,
      }
    }

    // Instance type to be created
    const newInstanceTypes = []

    // Instance type to be updated
    const updateInstanceTypes = []

    // Instance type to be deleted
    const deleteInstanceTypes = []

    let instanceTypeNoNeedToBeUpdated = 0

    // First, loop through the instance types from the cloud providers and check if not
    // exists in the database, then add it to the newInstanceTypes array. If it exists,
    // then check if the data is the same, if not, then add it to the updateInstanceTypes
    // array.
    for (const [key, value] of Object.entries(typeMap)) {
      if (!dbTypeMap[key]) {
        newInstanceTypes.push(value)
      } else {
        if (
          dbTypeMap[key].cpu !== value.cpu ||
          dbTypeMap[key].memory !== value.memory ||
          dbTypeMap[key].hourlyCost !== value.hourlyCost ||
          dbTypeMap[key].operatingSystem !== value.operatingSystem ||
          dbTypeMap[key].tenancy !== value.tenancy
        ) {
          updateInstanceTypes.push({
            id: dbTypeMap[key].id,
            ...value,
          })
        } else {
          instanceTypeNoNeedToBeUpdated += 1
        }
      }
    }
    // SECOND, loop through the instance types from the database and check if not
    // exists in the cloud providers, then add it to the deleteInstanceTypes array.
    for (const [key, value] of Object.entries(dbTypeMap)) {
      if (!typeMap[key]) {
        deleteInstanceTypes.push(value)
      }
    }
    this.logger.log(
      `✅ Total instance types discovered: ${instanceTypes.length}`,
    )
    this.logger.log(
      `✅ Total instance types no need to be updated: ${instanceTypeNoNeedToBeUpdated}`,
    )
    this.logger.log(
      `✅ Total instance types to be created: ${newInstanceTypes.length}`,
    )
    this.logger.log(
      `✅ Total instance types to be updated: ${updateInstanceTypes.length}`,
    )
    this.logger.log(
      `✅ Total instance types to be deleted: ${deleteInstanceTypes.length}`,
    )

    // Database operations =============================================
    // Create new instance types
    try {
      const promiseArray = _.chunk(newInstanceTypes, CHUNK).map((data) =>
        this.prisma.instanceTypeMapping.createMany({
          data,
        }),
      )
      await Promise.allSettled(promiseArray)
    } catch (error) {
      this.logger.error(
        `Error creating new (${newInstanceTypes.length}) instance types: ${error.message}, stack: ${error.stack}`,
      )
    }

    // Delete instance types
    if (deleteInstanceTypes.length > 0) {
      try {
        const deleteRawSql = `
        DELETE FROM cloud_provider_driver.instance_type_mapping itm
        WHERE itm."id" IN (${deleteInstanceTypes
          .map((item) => item.id)
          .join(',')})
          `
        await this.prisma
          .connectMasterDB()
          .$queryRawUnsafe<Array<{ id: number; key: string; value: string }>>(
            deleteRawSql,
          )
      } catch (error) {
        this.logger.error(
          `Error deleting (${deleteInstanceTypes.length}) instance types: ${error.message}, stack: ${error.stack}`,
        )
      }
    }

    // Update instance types
    const trans = updateInstanceTypes.map((item) => {
      return this.prisma.instanceTypeMapping.update({
        where: {
          id: item.id,
        },
        data: {
          cpu: item.cpu,
          memory: item.memory,
          hourlyCost: item.hourlyCost,
          isDeleted: false,
        },
      })
    })
    try {
      await this.prisma.connectMasterDB().$transaction(trans)
    } catch (error) {
      this.logger.warn(
        `Error updating (${updateInstanceTypes.length}) instance types: ${error.message}, stack: ${error.stack}`,
      )
    }

    this.logger.log(`✅ Sync instance type completed.`)
    return
  }

  private async getAWS(): Promise<InstanceTypeMappingType[]> {
    const client = new EC2Client({
      region: 'ap-southeast-1',
    })
    const cmd = new DescribeRegionsCommand({})
    const res = await client.send(cmd)
    const regions = res.Regions
    const instanceType: InstanceTypeMappingType[] = []
    const pricingClient = new PricingClient({ region: 'us-east-1' })
    for (const region of regions) {
      try {
        this.logger.log(
          `Getting AWS instance types for region ${region.RegionName}`,
        )
        const input = {
          // GetProductsRequest
          FormatVersion: 'aws_v1',
          ServiceCode: 'AmazonEC2', // required
          Filters: [
            {
              Type: FilterType.TERM_MATCH,
              Field: 'serviceCode',
              Value: 'AmazonEC2',
            },
            {
              Type: FilterType.TERM_MATCH,
              Field: 'productFamily',
              Value: 'Compute Instance',
            },
            {
              Type: FilterType.TERM_MATCH,
              Field: 'regionCode',
              Value: `${region.RegionName}`,
            },
            {
              Type: FilterType.TERM_MATCH,
              Field: 'capacitystatus',
              Value: `Used`,
            },
          ],
          NextToken: '',
        }
        let nextToken
        do {
          const command = new GetProductsCommand({
            ...input,
            NextToken: nextToken,
          })
          const data = await pricingClient.send(command)
          const priceList = data.PriceList as unknown as LazyJsonString[]
          nextToken = data.NextToken
          for (const res of priceList) {
            const jsonInstanceType = JSON.parse(res.toJSON()) as any
            const attributes = jsonInstanceType['product']?.attributes
            const onDemand = jsonInstanceType['terms']?.OnDemand
            const cost = this.getAwsOndemandCost(onDemand)
            if (cost) {
              instanceType.push({
                name: attributes?.instanceType,
                cpu: Number(attributes?.vcpu),
                memory: this.convertAwsMemory(attributes?.memory),
                regionId: region.RegionName,
                provider: CloudProvider.AWS,
                variant: jsonInstanceType,
                hourlyCost: cost,
                operatingSystem: AwsUtils.getOperatingSystem(
                  attributes?.operation,
                ),
                tenancy: AwsUtils.getTenancy(attributes?.tenancy),
              })
            }
          }
        } while (nextToken)
      } catch (error) {
        this.logger.warn(
          `Error getting instance types for region ${region.RegionName}: ${error.message}, stack: ${error.stack}`,
        )
      }
    }
    this.logger.log(`Total: ${instanceType.length} AWS instance types.`)
    return instanceType
  }

  private convertAwsMemory(memory: string): number {
    const memInfo = memory.split(' ')
    const value = memInfo[0]
    const unit = memInfo[1]
    switch (unit) {
      case 'GiB':
        return Number(value)
      default: {
        throw Error('Unsupported memory unit')
      }
    }
  }

  private getAwsOndemandCost(onDemand): number {
    // Example Object
    // {
    //   "2BRK348G4X6DKB8G.JRTCKXETXF": {
    //     "priceDimensions": {
    //       "2BRK348G4X6DKB8G.JRTCKXETXF.6YS6EN2CT7": {
    //         "unit": "Hrs",
    //         "endRange": "Inf",
    //         "description": "$7.713 per Dedicated Linux with SQL Server Enterprise i4i.4xlarge Instance Hour",
    //         "appliesTo": [],
    //         "rateCode": "2BRK348G4X6DKB8G.JRTCKXETXF.6YS6EN2CT7",
    //         "beginRange": "0",
    //         "pricePerUnit": {
    //           "USD": "7.7130000000"
    //         }
    //       }
    //     },
    //     "sku": "2BRK348G4X6DKB8G",
    //     "effectiveDate": "2023-11-01T00:00:00Z",
    //     "offerTermCode": "JRTCKXETXF",
    //     "termAttributes": {}
    //   }
    // }
    let cost = 0
    try {
      const key = Object.keys(onDemand)[0]
      const dimensionData = onDemand[key]?.priceDimensions
      const dimensionKey = Object.keys(dimensionData)[0]
      const costData = dimensionData[dimensionKey]
      cost = Number(costData?.pricePerUnit?.USD || 0)
    } catch (e) {
      this.logger.warn(`Failed to getn aws ondemand cost: error: ${e}`)
    }
    return cost
  }
  private async getGCP(): Promise<InstanceTypeMappingType[]> {
    const project = process.env.GOOGLE_APPLICATION_PROJECT
    const machineTypeClient = new MachineTypesClient({
      project,
    })
    const res = await machineTypeClient.aggregatedListAsync({
      project,
    })
    // Create a json object with type definitions
    const types: { [key: string]: InstanceTypeMappingType } = {}
    for await (const [zone, instancesObject] of res) {
      const instances = instancesObject.machineTypes
      this.logger.log(`Getting GCP instance types for zone ${zone}`)
      if (instances && instances.length > 0) {
        for (const instance of instances) {
          const key = this.buildKeyToMapInstanceType(
            CloudProvider.GCP,
            instance.name,
            zone,
          )
          types[key] = {
            name: instance.name,
            cpu: instance.guestCpus,
            memory: instance.memoryMb / 1024,
            regionId: instance.zone,
            provider: CloudProvider.GCP,
            variant: instance,
          }
        }
      }
    }
    return Object.values(types)
  }
  private async getAZURE(): Promise<InstanceTypeMappingType[]> {
    const tenantId = process.env.AZURE_TENANT_ID
    const clientId = process.env.AZURE_CLIENT_ID
    const clientSecret = process.env.AZURE_CLIENT_SECRET
    const subscriptionId = process.env.AZURE_SUBSCRIPTION_ID
    const client = new SubscriptionClient(
      new ClientSecretCredential(tenantId, clientId, clientSecret),
    )
    const locations = await (
      await client.subscriptions
        .listLocations(process.env.AZURE_SUBSCRIPTION_ID)
        .byPage()
        .next()
    ).value.map((item) => item.name)
    const computeClient = new ComputeManagementClient(
      AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
      subscriptionId,
    )
    const types: { [key: string]: InstanceTypeMappingType } = {}
    for (const location of locations) {
      try {
        const res = await (
          await computeClient.virtualMachineSizes.list(location).byPage().next()
        ).value
        this.logger.log(`Getting AZURE instance types for location ${location}`)
        for (const item of res) {
          const key = this.buildKeyToMapInstanceType(
            CloudProvider.AZURE,
            item.name,
            location,
          )
          types[key] = {
            name: item.name,
            cpu: item.numberOfCores,
            memory: item.memoryInMB / 1024,
            regionId: location,
            provider: CloudProvider.AZURE,
            variant: item,
          }
        }
      } catch (error) {
        this.logger.warn(
          `Error getting instance types for location ${location}: ${error.message}, stack: ${error.stack}`,
        )
      }
    }
    return Object.values(types)
  }

  private buildKeyToMapInstanceType(
    provider: CloudProvider,
    type: string,
    region: string,
    os?: string,
    tenancy?: string,
  ) {
    return `${provider}---${type}---${region}---${os}---${tenancy}`
  }
}
