import {
  DescribeSecurityGroupsResponseBodySecurityGroupsSecurityGroup,
  DescribeSecurityGroupAttributeResponseBodyPermissionsPermission,
} from '@alicloud/ecs20140526'

export interface IAlcSecurityGroup
  extends DescribeSecurityGroupsResponseBodySecurityGroupsSecurityGroup {
  permission?: DescribeSecurityGroupAttributeResponseBodyPermissionsPermission[]
}
