import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataDisplayInterface } from '@common/interfaces/resource-data.interface'
import { TccCeElasticIpInterface } from '@common/interfaces/tencent/tcc-ce-elastic-ip.interface'

export default function TccCeElasticIpDisplayTransform(
  eip: TccCeElasticIpInterface,
): ResourceDataDisplayInterface {
  const { AddressId, AddressName, AddressStatus, CreatedTime, regionId } = eip

  return {
    cloudId: AddressId,
    name: AddressName,
    variant: eip,
    regionId,
    publicIpv4Pool: eip.AddressIp, // TODO: Not sure about this mapping. Check it out
    privateIpAddress: eip.PrivateAddressIp,
    networkType: eip.AddressType,
    resourceState:
      ResourceStateMapper.ELASTIC_IP.TCC[AddressStatus.toLocaleUpperCase()],
    resourceCreatedTime: new Date(CreatedTime),
  }
}
