import { VirtualMachine } from '@azure/arm-compute'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceFieldMapper } from '@common/constants/resource-status.constant'
import { ResourceDataDisplayInterface } from '@common/interfaces/resource-data.interface'

export default async function AzureCeInstanceDisplayTransform(
  instance: VirtualMachine,
): Promise<ResourceDataDisplayInterface> {
  const { id, name, location, vmId } = instance
  return {
    name: name || String(vmId),
    cloudId: String(id),
    variant: instance,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.AZURE].CREATED_AT],
    ),
    // resourceState:
    //   (instanceStatus &&
    //     ResourceStateMapper.INSTANCE.AZURE[instanceStatus.toLocaleUpperCase()]) ||
    //   ResourceDataState.UNKNOWN,
    regionId: location,
    CPUPlatform: '',
    tags: Object.values(instance.tags || {}),
    instanceType: instance.hardwareProfile?.vmSize,
    memory: '',
    os: instance.storageProfile.osDisk.osType,
    diskSize: instance.storageProfile.osDisk.diskSizeGB.toString(),
    distribution: '',
    description: '',
  }
}
