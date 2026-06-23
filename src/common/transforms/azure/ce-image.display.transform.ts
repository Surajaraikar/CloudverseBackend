import { VirtualMachine } from '@azure/arm-compute'
import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeImageDisplayTransform(
  instance: VirtualMachine,
): ResourceDataDisplayInterface {
  const { id, storageProfile } = instance
  return {
    cloudId: id,
    name: storageProfile.imageReference?.offer,
    os: storageProfile.osDisk.osType,
    diskSize: storageProfile.osDisk.diskSizeGB.toString(),
    distribution: storageProfile.imageReference?.sku,
    description: '',
  }
}
