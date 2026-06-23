import { ReservedInstances } from '@aws-sdk/client-ec2'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeReservedInstanceTransform(
  reservedInstance: ReservedInstances,
): ResourceDataInterface {
  const { ReservedInstancesId, State, Start, Tags, AvailabilityZone } =
    reservedInstance
  return {
    cloudId: ReservedInstancesId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || ReservedInstancesId,
    variant: reservedInstance,
    resourceCreatedTime: new Date(Start),
    resourceState:
      (State &&
        ResourceStateMapper.RESERVED_INSTANCE.AWS[State.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZone,
    regionId:
      AvailabilityZone?.slice(0, -1) || (reservedInstance as any)?.regionId,
  }
}
