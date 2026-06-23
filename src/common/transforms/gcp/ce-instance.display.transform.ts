import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { GcpCeInstanceInterface } from '@modules/cloud-resources/ce/instances/gcp/gcp.service'

export default function GcpCeInstanceDisplayTransform(
  instance: GcpCeInstanceInterface,
): ResourceDataDisplayInterface {
  const { id, status, zone, name, labels, cpuPlatform, cvtMachineTypeInfo } =
    instance
  const memoryMb = cvtMachineTypeInfo?.memoryMb
    ? [cvtMachineTypeInfo?.memoryMb, 'MB'].join(' ')
    : ''
  return {
    name: name || String(id),
    cloudId: String(id),
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.GCP].CREATED_AT],
    ),
    resourceState:
      (status &&
        ResourceStateMapper.INSTANCE.GCP[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId: zone?.split('/')[1].split('-').slice(0, -1).join('-'),
    zoneId: zone?.split('/')[1],
    CPUPlatform: cpuPlatform,
    memory: memoryMb,
    instanceType: cvtMachineTypeInfo?.name,
    vCPUs: cvtMachineTypeInfo?.guestCpus,
    tags: Object.values(labels),
  }
}
