import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccCeElasticIpInterface } from '@common/interfaces/tencent/tcc-ce-elastic-ip.interface'

export default function TccCeElasticIpTransform(
  eip: TccCeElasticIpInterface,
): ResourceDataInterface {
  const { AddressId, AddressName, AddressStatus, CreatedTime, regionId } = eip

  return {
    cloudId: AddressId,
    name: AddressName,
    variant: eip,
    regionId,
    resourceState:
      ResourceStateMapper.ELASTIC_IP.TCC[AddressStatus.toLocaleUpperCase()],
    resourceCreatedTime: new Date(CreatedTime),
  }
}
