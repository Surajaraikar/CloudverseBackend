import { IAlcSecurityGroup } from '../../interfaces/alc/alc-security-group.interface'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeSecurityGroupTransform(
  securityGroup: IAlcSecurityGroup,
): ResourceDataInterface {
  const { securityGroupId, securityGroupName, creationTime, regionId } =
    securityGroup
  return {
    cloudId: securityGroupId,
    name: securityGroupName || securityGroupId,
    variant: securityGroup,
    regionId,
    resourceCreatedTime: new Date(creationTime),
  }
}
