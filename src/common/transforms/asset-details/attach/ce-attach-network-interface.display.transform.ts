import { NetworkInterface } from '@azure/arm-network'
import { InstanceNetworkInterface } from '@aws-sdk/client-ec2'
import { DescribeInstancesResponseBodyInstancesInstanceNetworkInterfacesNetworkInterface } from '@alicloud/ecs20140526'
import { google } from '@google-cloud/compute/build/protos/protos'

import { TccCeNetworkInterfaceInterface } from '@common/interfaces/tencent/tcc-ce-network-interface.interface'
import { InstanceAttachNetworkInterface } from '@common/interfaces/resource-data.interface'
import INetworkInterface = google.cloud.compute.v1.INetworkInterface

function GcpCeAttachNetworkInterfaceDisplayTransform(
  networkInterface: INetworkInterface,
): InstanceAttachNetworkInterface {
  const { subnetwork, network, networkIP } = networkInterface
  const networkId = network?.split('/')?.pop() || ''
  const subnet = subnetwork?.split('/')?.pop() || ''
  return {
    networkId,
    subnet,
    ipAddress: networkIP,
  }
}

function AwsCeAttachNetworkInterfaceDisplayTransform(
  id?: number,
  eIpId?: number,
  subnetId?: number,
  instanceNetworkInterface?: InstanceNetworkInterface,
): InstanceAttachNetworkInterface {
  const { NetworkInterfaceId, SubnetId, PrivateIpAddress } =
    instanceNetworkInterface
  return {
    id,
    networkId: NetworkInterfaceId,
    subnet: SubnetId,
    ipAddress: PrivateIpAddress,
    eIpId,
    subnetId,
  }
}

function DoCeAttachNetworkInterfaceDisplayTransform(
  network: any,
): InstanceAttachNetworkInterface {
  return {
    ipAddress: network?.ip_address,
  }
}

function AzureCeAttachNetworkInterfaceDisplayTransform(
  id?: number,
  eIpId?: number,
  subnetId?: number,
  networkInterface?: NetworkInterface,
): InstanceAttachNetworkInterface {
  const { id: networkId, ipConfigurations } = networkInterface
  const ipConfiguration = ipConfigurations.length > 0 && ipConfigurations[0]
  return {
    id,
    eIpId,
    subnetId,
    networkId,
    subnet: ipConfiguration?.subnet?.id?.split('/')?.slice(-1)?.[0],
    ipAddress: ipConfiguration?.privateIPAddress,
  }
}

function AlcCeAttachNetworkInterfaceDisplayTransform(
  id?: number,
  eIpId?: number,
  subnetId?: number,
  networkInterface?: DescribeInstancesResponseBodyInstancesInstanceNetworkInterfacesNetworkInterface,
): InstanceAttachNetworkInterface {
  const { networkInterfaceId, primaryIpAddress } = networkInterface
  return {
    id,
    eIpId,
    subnetId,
    networkId: networkInterfaceId,
    ipAddress: primaryIpAddress,
  }
}

function TccCeAttachNetworkInterfaceDisplayTransform(
  id: number,
  networkInterface: TccCeNetworkInterfaceInterface,
): InstanceAttachNetworkInterface {
  const { NetworkInterfaceId, SubnetId, PrivateIpAddressSet } = networkInterface
  const primaryIpAddress = PrivateIpAddressSet.length
    ? PrivateIpAddressSet[0].PrivateIpAddress
    : ''
  return {
    id,
    networkId: NetworkInterfaceId,
    subnet: SubnetId,
    ipAddress: primaryIpAddress,
  }
}

export {
  GcpCeAttachNetworkInterfaceDisplayTransform,
  AwsCeAttachNetworkInterfaceDisplayTransform,
  AzureCeAttachNetworkInterfaceDisplayTransform,
  DoCeAttachNetworkInterfaceDisplayTransform,
  AlcCeAttachNetworkInterfaceDisplayTransform,
  TccCeAttachNetworkInterfaceDisplayTransform,
}
