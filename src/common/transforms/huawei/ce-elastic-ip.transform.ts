import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiCeElasticIpTransform(
  eip: any,
): ResourceDataInterface {
  const { id, public_ip_address, create_time, status, regionId } = eip

  return {
    cloudId: id,
    name: public_ip_address,
    variant: eip,
    regionId: regionId,
    resourceState:
      ResourceStateMapper.ELASTIC_IP.HUAWEI[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(create_time),
  }
}
