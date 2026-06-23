import { AvailabilityZone } from '@aws-sdk/client-ec2'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeZoneTransform(
  jobInfoId: number,
  rawData: AvailabilityZone[],
): ResourceDataInterface[] {
  return rawData.map((az) => {
    const { ZoneName } = az
    return {
      cloudId: ZoneName,
      variant: az,
      jobInfoId,
    }
  })
}
