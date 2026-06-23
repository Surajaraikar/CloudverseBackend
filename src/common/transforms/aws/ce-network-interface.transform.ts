import { NetworkInterface } from '@aws-sdk/client-ec2'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeNetworkInterfaceTranform(
  networkInterface: NetworkInterface,
): ResourceDataInterface {
  const { NetworkInterfaceId, TagSet, Status, AvailabilityZone } =
    networkInterface

  return {
    cloudId: NetworkInterfaceId,
    name: TagSet?.find((i) => i.Key === 'Name')?.Value || NetworkInterfaceId,
    variant: networkInterface,
    resourceState:
      (Status &&
        ResourceStateMapper.NETWORK_INTERFACE.AWS[
          Status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZone,
    regionId: AvailabilityZone?.slice(0, -1),
  }
}
