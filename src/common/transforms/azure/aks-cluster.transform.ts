import { ManagedCluster } from '@azure/arm-containerservice'
import { ResourceDataState } from '@prisma/client'
import { ContainerInterface } from '../../interfaces/container.interface'

export default function AzureAksClusterTransform(
  data: ManagedCluster,
): ContainerInterface {
  const { name, id, location, powerState } = data
  return {
    variant: data,
    cloudId: id?.toLowerCase(),
    name: name,
    regionId: location,
    resourceState: ResourceDataState[powerState.code.toUpperCase()],
  }
}
