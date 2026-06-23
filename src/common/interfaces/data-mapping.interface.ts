import { Integration } from '@prisma/client'
import { ResourceTypeEnum } from '../enums/resource-types.enum'
import { BatchPayload } from './batch-payload.interface'
import { ResourceDataInterface } from './resource-data.interface'

export interface DataMappingInterface {
  autoTagCloudverseCloudId(
    integration: Integration,
    resourceType: ResourceTypeEnum,
    resourceData: ResourceDataInterface[],
  ): Promise<BatchPayload>
}
