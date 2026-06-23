import { Subnet } from '@aws-sdk/client-ec2'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function AwsCeSubnetTransform(
  subnet: Subnet,
): ResourceDataInterface {
  const { AvailabilityZone, State, SubnetId, Tags } = subnet
  return {
    cloudId: SubnetId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || SubnetId,
    variant: subnet,
    resourceState:
      (State && ResourceStateMapper.SUBNET.AWS[State.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZone,
    regionId: AvailabilityZone?.slice(0, -1),
  }
}
