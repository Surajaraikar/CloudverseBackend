import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { SpotInstanceRequest } from '@aws-sdk/client-ec2'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeSpotInstanceTranform(
  spotInstance: SpotInstanceRequest,
): ResourceDataInterface {
  const {
    SpotInstanceRequestId,
    State,
    Tags,
    CreateTime,
    LaunchedAvailabilityZone,
  } = spotInstance
  return {
    cloudId: SpotInstanceRequestId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || SpotInstanceRequestId,
    variant: spotInstance,
    resourceCreatedTime: new Date(CreateTime),
    resourceState:
      (State &&
        ResourceStateMapper.SPOT_INSTANCE.AWS[State.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: LaunchedAvailabilityZone,
    regionId: LaunchedAvailabilityZone?.slice(0, -1),
  }
}
