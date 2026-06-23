import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { Instance } from 'tencentcloud-sdk-nodejs/tencentcloud/services/cvm/v20170312/cvm_models'

import TccUtils from '@utils/tcc.utils'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '@common/constants/resource-status.constant'
import { ResourceDataDisplayInterface } from '@common/interfaces/resource-data.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default async function TccCeInstanceDisplayTransform(
  instance: Instance,
): Promise<ResourceDataDisplayInterface> {
  const {
    OsName,
    Placement,
    InstanceId,
    InstanceName,
    InstanceState,
    InstanceType,
    SystemDisk,
    Memory,
    CPU,
  } = instance

  return {
    name: InstanceName || String(InstanceId),
    cloudId: String(InstanceId),
    variant: instance,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.AZURE].CREATED_AT],
    ),
    resourceState:
      (InstanceState &&
        ResourceStateMapper.INSTANCE.TCC[InstanceState.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: Placement.Zone,
    regionId: TccUtils.getRegionFromZone(Placement.Zone),
    tags: instance.Tags.map(({ Value }) => Value),
    instanceType: InstanceType,
    memory: Memory.toString(),
    os: OsName,
    vCPUs: CPU,
    diskSize: SystemDisk.DiskSize.toString(),
  }
}
