import { DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSetPrivateIpSetsPrivateIpSet } from '@alicloud/ecs20140526'
import { NetworkInterfacePrivateIpAddress } from '@aws-sdk/client-ec2'
import { NetworkInterface, PublicIPAddress } from '@azure/arm-network'
import { PrivateIpAddressSpecification } from 'tencentcloud-sdk-nodejs/tencentcloud/services/vpc/v20170312/vpc_models'
import { AttachPrivateIpAdressInterface } from '@common/interfaces/resource-data.interface'

function AwsCeAttachPrivateIpDisplayTransform(
  privateIpAddress: NetworkInterfacePrivateIpAddress,
): AttachPrivateIpAdressInterface {
  const { Primary, PrivateDnsName, PrivateIpAddress } = privateIpAddress
  return {
    primary: Primary,
    publicIpAddress: privateIpAddress?.Association?.PublicIp,
    privateIpAddress: PrivateIpAddress,
    publicDnsName: privateIpAddress?.Association?.PublicDnsName,
    privateDnsName: PrivateDnsName,
  }
}

function AzureCeAttachPrivateIpDisplayTransform(
  networkInterface: NetworkInterface,
  publicIpAddressData: PublicIPAddress,
): AttachPrivateIpAdressInterface {
  const { ipConfigurations } = networkInterface
  const ipConfiguration = ipConfigurations.length > 0 && ipConfigurations[0]
  const { ipAddress } = publicIpAddressData
  return {
    primary: ipConfiguration?.primary,
    publicIpAddress: ipAddress,
    privateIpAddress: ipConfiguration?.privateIPAddress,
    publicDnsName: '',
    privateDnsName: '',
  }
}

function AlcCeAttachPrivateIpDisplayTransform(
  privateIpSet: DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSetPrivateIpSetsPrivateIpSet,
): AttachPrivateIpAdressInterface {
  const { primary, privateIpAddress, associatedPublicIp } = privateIpSet
  return {
    primary: primary,
    publicIpAddress: associatedPublicIp?.publicIpAddress,
    privateIpAddress: privateIpAddress,
    publicDnsName: '',
    privateDnsName: '',
  }
}

function TccCeAttachPrivateIpDisplayTransform(
  privateIpAddress: PrivateIpAddressSpecification,
): AttachPrivateIpAdressInterface {
  return {
    primary: privateIpAddress.Primary,
    publicIpAddress: privateIpAddress.PublicIpAddress,
    privateIpAddress: privateIpAddress.PrivateIpAddress,
    publicDnsName: '',
    privateDnsName: '',
  }
}

export {
  AwsCeAttachPrivateIpDisplayTransform,
  AzureCeAttachPrivateIpDisplayTransform,
  AlcCeAttachPrivateIpDisplayTransform,
  TccCeAttachPrivateIpDisplayTransform,
}
