import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function GcpRdsInstanceTransform(
  instance: any,
): ResourceDataInterface {
  const { etag, name, region, createTime, state } = instance
  return {
    cloudId: etag,
    name: name,
    regionId: region,
    variant: instance,
    resourceState:
      ResourceStateMapper.RDS_INSTANCE.GCP[state.toLocaleUpperCase()],
    resourceCreatedTime: new Date(createTime),
  }
}
