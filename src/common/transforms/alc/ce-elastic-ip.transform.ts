import { DescribeEipAddressesResponseBodyEipAddressesEipAddress } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeElasticIpTransform(
  address: DescribeEipAddressesResponseBodyEipAddressesEipAddress,
): ResourceDataInterface {
  const { allocationId, allocationTime, regionId, status } = address
  return {
    cloudId: allocationId,
    name: allocationId,
    variant: address,
    regionId: regionId,
    resourceState:
      ResourceStateMapper.ELASTIC_IP.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(allocationTime),
  }
}
