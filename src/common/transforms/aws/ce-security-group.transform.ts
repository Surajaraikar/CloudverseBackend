import { SecurityGroup } from '@aws-sdk/client-ec2'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'

export default function AwsCeSecurityGroupTransform(
  securityGroup: SecurityGroup,
): ResourceDataInterface {
  const { GroupId, Tags } = securityGroup
  return {
    cloudId: GroupId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || GroupId,
    variant: securityGroup,
    regionId: (securityGroup as any)?.regionId,
  }
}
