import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { Instance } from '@aws-sdk/client-ec2'

export default function AwsCeImageDisplayTransform(
  instance: Instance,
): ResourceDataDisplayInterface {
  return {
    cloudId: instance?.ImageId || null,
    name: instance?.ImageId || null,
    os: instance?.PlatformDetails || null,
  }
}
