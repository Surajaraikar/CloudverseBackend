import { Instance } from '@aws-sdk/client-ec2'
import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function AwsCeInstanceDisplayTransform(
  instance: Instance,
): ResourceDataDisplayInterface {
  const {
    Tags,
    InstanceId,
    State: { Name },
    Placement: { AvailabilityZone },
  } = instance
  return {
    cloudId: InstanceId,
    instanceType: instance?.InstanceType || null,
    regionId: AvailabilityZone?.slice(0, -1),
    zoneId: AvailabilityZone,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || InstanceId,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.AWS].CREATED_AT],
    ),
    vCPUs: instance?.CpuOptions?.CoreCount || null,
    resourceState:
      (Name && ResourceStateMapper.INSTANCE.AWS[Name.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    tags: Tags?.map((i) => i.Value) || null,
  }
}
