import { Instance } from '@aws-sdk/client-ec2'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function AwsCeInstanceTransform(
  instance: Instance,
): ResourceDataInterface {
  const {
    Tags,
    InstanceId,
    State: { Name },
    Placement: { AvailabilityZone },
  } = instance
  return {
    name: Tags?.find((i) => i.Key === 'Name')?.Value || InstanceId,
    cloudId: InstanceId,
    variant: instance,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.AWS].CREATED_AT],
    ),
    resourceState:
      (Name && ResourceStateMapper.INSTANCE.AWS[Name.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZone,
    regionId: AvailabilityZone?.slice(0, -1),
  }
}
