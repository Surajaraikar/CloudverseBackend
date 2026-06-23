import { HostedZone } from '@aws-sdk/client-route-53'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsNetworkHostedZoneTransform(
  hostedZone: HostedZone,
): ResourceDataInterface {
  const { Name, Id } = hostedZone
  return {
    cloudId: Id?.replace('/hostedzone/', ''),
    name: Name,
    variant: hostedZone,
  }
}
