import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function HuaweiCeSecurityGroupTransform(
  securityGroup: any,
): ResourceDataInterface {
  const { id, name, regionId } = securityGroup

  return {
    cloudId: id,
    variant: securityGroup,
    name: name,
    regionId,
  }
}
