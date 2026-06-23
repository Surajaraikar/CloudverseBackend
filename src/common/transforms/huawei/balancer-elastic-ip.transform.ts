import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiBalancerElasticIpTransform(
  balancer: any,
): ResourceDataInterface {
  const { id, name, created_at, regionId, provisioning_status } = balancer
  return {
    cloudId: id,
    name,
    variant: balancer,
    regionId,
    resourceCreatedTime: new Date(created_at),
    resourceState:
      (provisioning_status &&
        ResourceStateMapper.LOAD_BALANCER_ELASTIC_IP.HUAWEI[
          provisioning_status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
  }
}
