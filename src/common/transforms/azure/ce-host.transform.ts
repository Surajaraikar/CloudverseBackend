import { DedicatedHost } from '@azure/arm-compute'
import { CloudProvider } from '@prisma/client'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeHostTransform(
  host: DedicatedHost,
): ResourceDataInterface {
  const { id, name, location } = host

  return {
    cloudId: id as string,
    variant: host,
    name: name,
    regionId: location,
    resourceCreatedTime: new Date(
      host[ResourceFieldMapper[CloudProvider.AZURE].CREATED_AT],
    ),
    resourceState:
      ResourceStateMapper.HOST.AZURE[
        host[
          ResourceFieldMapper[CloudProvider.AZURE].STATUS
        ].toLocaleUpperCase()
      ],
  }
}
