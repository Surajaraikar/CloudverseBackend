import { SecurityGroup } from '@aws-sdk/client-ec2'
import { NetworkSecurityGroup } from '@azure/arm-network'
import { TccCeSecurityGroupInterface } from '@common/interfaces/tencent/tcc-ce-security-group.interface'
import { IAlcSecurityGroup } from '@common/interfaces/alc/alc-security-group.interface'
import {
  AttachSecurityGroupPermission,
  AttachIpPermissionInterface,
  AttachIpPermissionsEgressInterface,
} from '@common/interfaces/resource-data.interface'

function AwsCeAttachSecurityGroupPermissionDisplayTransform(
  securityGroup: SecurityGroup,
): AttachSecurityGroupPermission {
  const { IpPermissions, IpPermissionsEgress } = securityGroup
  const ipPermissions: AttachIpPermissionInterface[] = IpPermissions?.map(
    (i) => ({
      toPort: i?.ToPort?.toString(),
      fromPort: i?.FromPort?.toString(),
      ipRanges: i?.IpRanges?.pop()?.CidrIp || '',
      protocol: i?.IpProtocol,
    }),
  )
  const ipPermissionsEgress: AttachIpPermissionsEgressInterface[] =
    IpPermissionsEgress?.map((ipe) => ({
      ipRanges: ipe?.IpRanges?.pop()?.CidrIp || '',
      protocol: ipe?.IpProtocol,
    }))

  return {
    ipPermissions,
    ipPermissionsEgress,
  }
}

function AzureCeAttachSecurityGroupPermissionDisplayTransform(
  securityGroup: NetworkSecurityGroup,
): AttachSecurityGroupPermission {
  const { securityRules, defaultSecurityRules } = securityGroup
  const ipPermissions: AttachIpPermissionInterface[] = []
  const ipPermissionsEgress: AttachIpPermissionsEgressInterface[] = []
  securityRules.forEach((i) => {
    if (i?.direction == 'Inbound')
      ipPermissions.push({
        toPort: i?.sourcePortRange,
        fromPort: i?.destinationPortRange,
        ipRanges: i?.destinationAddressPrefix || '',
        protocol: i?.protocol,
      })
    else if (i?.direction == 'Outbound') {
      ipPermissionsEgress.push({
        ipRanges: i?.destinationAddressPrefix || '',
        protocol: i?.protocol,
      })
    }
  })

  defaultSecurityRules.forEach((i) => {
    if (i?.direction == 'Inbound')
      ipPermissions.push({
        toPort: i?.sourcePortRange,
        fromPort: i?.destinationPortRange,
        ipRanges: i?.destinationAddressPrefix || '',
        protocol: i?.protocol,
      })
    else if (i?.direction == 'Outbound') {
      ipPermissionsEgress.push({
        ipRanges: i?.destinationAddressPrefix || '',
        protocol: i?.protocol,
      })
    }
  })

  return {
    ipPermissions,
    ipPermissionsEgress,
  }
}

function AlcCeAttachSecurityGroupPermissionDisplayTransform(
  securityGroup: IAlcSecurityGroup,
): AttachSecurityGroupPermission {
  const { permission } = securityGroup
  const ipPermissions: AttachIpPermissionInterface[] = []
  const ipPermissionsEgress: AttachIpPermissionsEgressInterface[] = []
  permission?.forEach((i) => {
    if (i?.direction == 'ingress')
      ipPermissions.push({
        toPort: i?.portRange,
        fromPort: i?.sourcePortRange,
        ipRanges: i?.sourceCidrIp || '',
        protocol: i?.ipProtocol,
      })
    else if (i?.direction == 'egress') {
      ipPermissionsEgress.push({
        ipRanges: i?.sourceCidrIp || '',
        protocol: i?.ipProtocol,
      })
    }
  })

  return {
    ipPermissions,
    ipPermissionsEgress,
  }
}

function TccCeAttachSecurityGroupPermissionDisplayTransform(
  securityGroup: TccCeSecurityGroupInterface,
): AttachSecurityGroupPermission {
  const { SecurityGroupPolicies } = securityGroup
  const ipPermissions: AttachIpPermissionInterface[] =
    SecurityGroupPolicies?.Ingress?.map((ig) => ({
      ipRanges: ig?.CidrBlock || ig?.Ipv6CidrBlock,
      protocol: ig?.Protocol,
      fromPort: ig?.Port,
      toPort: ig?.Port,
    }))
  const ipPermissionsEgress: AttachIpPermissionsEgressInterface[] =
    SecurityGroupPolicies?.Egress?.map((eg) => ({
      ipRanges: eg?.CidrBlock || eg?.Ipv6CidrBlock,
      protocol: eg?.Protocol,
    }))

  return {
    ipPermissions,
    ipPermissionsEgress,
  }
}

function HuaweiCeAttachSecurityGroupPermissionDisplayTransform(
  securityGroup: any,
): AttachSecurityGroupPermission {
  const { security_group_rules } = securityGroup
  const ipPermissions: AttachIpPermissionInterface[] = []
  const ipPermissionsEgress: AttachIpPermissionsEgressInterface[] = []
  security_group_rules.forEach((i) => {
    if (i?.direction == 'ingress')
      ipPermissions.push({
        toPort: i?.port_range_max || 'All',
        fromPort: i?.port_range_min || 'All',
        ipRanges: i?.remote_ip_prefix || '',
        protocol: i?.protocol,
      })
    else if (i?.direction == 'egress') {
      ipPermissionsEgress.push({
        ipRanges: i?.remote_ip_prefix || '',
        protocol: i?.protocol,
      })
    }
  })
  return {
    ipPermissions,
    ipPermissionsEgress,
  }
}

export {
  AwsCeAttachSecurityGroupPermissionDisplayTransform,
  AzureCeAttachSecurityGroupPermissionDisplayTransform,
  AlcCeAttachSecurityGroupPermissionDisplayTransform,
  TccCeAttachSecurityGroupPermissionDisplayTransform,
  HuaweiCeAttachSecurityGroupPermissionDisplayTransform,
}
