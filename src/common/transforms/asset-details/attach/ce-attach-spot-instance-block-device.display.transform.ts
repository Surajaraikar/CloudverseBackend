import { BlockDeviceMapping } from '@aws-sdk/client-ec2'
import { AttachSpotInstanceBlockDeviceInterface } from '../../../interfaces/resource-data.interface'

function AwsCeAttachSpotInstanceBlockDeviceDisplayTransform(
  blockDevice: BlockDeviceMapping,
): AttachSpotInstanceBlockDeviceInterface {
  const {
    DeviceName,
    Ebs: { VolumeType, VolumeSize },
  } = blockDevice
  return {
    deviceName: DeviceName,
    volumeType: VolumeType,
    volumeSize: VolumeSize,
  }
}

export { AwsCeAttachSpotInstanceBlockDeviceDisplayTransform }
