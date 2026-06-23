import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IInstance = google.cloud.compute.v1.IInstance
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function GcpCeInstanceTransform(
  instance: IInstance,
): ResourceDataInterface {
  const { id, status, zone, name } = instance
  return {
    name: name || String(id),
    cloudId: String(id),
    variant: instance,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.GCP].CREATED_AT],
    ),
    resourceState:
      (status &&
        ResourceStateMapper.INSTANCE.GCP[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId: zone?.split('/')[1].split('-').slice(0, -1).join('-'),
    zoneId: zone?.split('/')[1],
  }
}
