import { ResourceFieldMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TccCeSecurityGroupInterface } from '@common/interfaces/tencent/tcc-ce-security-group.interface'

export default function TccCeSecurityGroupTransform(
  securityGroup: TccCeSecurityGroupInterface,
): ResourceDataInterface {
  const { SecurityGroupId, SecurityGroupName, regionId } = securityGroup
  return {
    cloudId: SecurityGroupId,
    name: SecurityGroupName,
    variant: securityGroup,
    resourceCreatedTime: new Date(
      securityGroup[ResourceFieldMapper.TCC.CREATED_AT],
    ),
    regionId,
  }
}
