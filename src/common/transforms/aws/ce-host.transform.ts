import { Host } from '@aws-sdk/client-ec2'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function AwsCeHostTransform(host: Host): ResourceDataInterface {
  const { AllocationTime, AvailabilityZone, HostId, State, Tags } = host
  return {
    cloudId: HostId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || HostId,
    variant: host,
    resourceCreatedTime: new Date(AllocationTime),
    resourceState:
      (State && ResourceStateMapper.HOST.AWS[State.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZone,
    regionId: AvailabilityZone?.slice(0, -1),
  }
}
