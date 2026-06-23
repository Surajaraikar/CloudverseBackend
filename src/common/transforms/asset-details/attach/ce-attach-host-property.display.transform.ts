import { HostProperties } from '@aws-sdk/client-ec2'
import { AttachHostPropertyInterface } from '../../../interfaces/resource-data.interface'

function AwsCeAttachHostDisplayTransform(
  hostProperties: HostProperties,
): AttachHostPropertyInterface {
  const { InstanceType, InstanceFamily, Cores, Sockets, TotalVCpus } =
    hostProperties
  return {
    instanceType: InstanceType || InstanceFamily,
    core: Cores,
    socket: Sockets,
    totalVCpus: TotalVCpus,
  }
}

// function AzureCeAttachNetworkInterfaceDisplayTransform(
//   networkInterface: NetworkInterface,
// ): InstanceAttachNetworkInterface {
//   const { id, ipConfigurations } = networkInterface
//   const ipConfiguration = ipConfigurations.length > 0 && ipConfigurations[0]
//   return {
//     networkId: id,
//     subnet: ipConfiguration?.subnet?.id,
//     ipAddress: ipConfiguration?.privateIPAddress,
//   }
// }

export { AwsCeAttachHostDisplayTransform }
