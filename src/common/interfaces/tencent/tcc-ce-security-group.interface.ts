import {
  SecurityGroup,
  SecurityGroupPolicySet,
} from 'tencentcloud-sdk-nodejs/tencentcloud/services/vpc/v20170312/vpc_models'

export interface TccCeSecurityGroupInterface extends SecurityGroup {
  regionId?: string
  SecurityGroupPolicies?: Pick<SecurityGroupPolicySet, 'Ingress' | 'Egress'>
}
