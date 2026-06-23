import { Vpc } from '@aws-sdk/client-ec2'
import { VirtualNetwork } from '@azure/arm-network'
import { google } from '@google-cloud/compute/build/protos/protos'

import { DoCeNetworkInterface } from '@common/interfaces/do'
import { ICIRDAssociation } from '@common/interfaces/resource-data.interface'
import { TccCeNetworkInterface } from '@common/interfaces/tencent/tcc-ce-vpc.interface'
import INetwork = google.cloud.compute.v1.INetwork
import { HuaweiCeVPCInterface } from '../../../interfaces/huawei/huawei-ce-vpc.interface'
import * as $Ecs20140526 from '@alicloud/ecs20140526'

export function AwsCeAttachVPCDisplayTransform(vpc: Vpc): ICIRDAssociation[] {
  const data = []
  if (vpc?.CidrBlockAssociationSet?.length) {
    vpc.CidrBlockAssociationSet.forEach((CIRD) => {
      const association = {
        block: CIRD.CidrBlock,
        state: CIRD.CidrBlockState.State,
      }
      data.push(association)
    })
  }
  return data
}

export function AzureCeAttachVPCDisplayTransform(
  vpc: VirtualNetwork,
): ICIRDAssociation[] {
  const data = []
  if (vpc?.addressSpace?.addressPrefixes?.length) {
    vpc.addressSpace.addressPrefixes.forEach((address) => {
      const association = {
        block: address,
        state: '',
      }
      data.push(association)
    })
  }
  return data
}

export function GcpCeAttachVPCDisplayTransform(
  vpc: INetwork,
): ICIRDAssociation[] {
  const data = []
  return data
}

export function DOCeAttachVPCDisplayTransform(
  vpc: DoCeNetworkInterface,
): ICIRDAssociation[] {
  const data = []
  const association = {
    block: vpc.ip_range,
    state: '',
  }
  data.push(association)
  return data
}

export function HuaweiCeAttachVPCDisplayTransform(
  vpc: HuaweiCeVPCInterface,
): ICIRDAssociation[] {
  const data = []
  const association = {
    block: vpc.cidr,
    state: '',
  }
  data.push(association)
  return data
}

export function AlibabaCeAttachVPCDisplayTransform(
  vpc: $Ecs20140526.DescribeVpcsResponseBodyVpcsVpc,
): ICIRDAssociation[] {
  const data = []
  const association = {
    block: vpc.cidrBlock,
    state: '',
  }
  data.push(association)
  return data
}

export function TccCeAttachVPCDisplayTransform(
  vpc: TccCeNetworkInterface,
): ICIRDAssociation[] {
  const data: ICIRDAssociation[] = []
  // Add CIDR block first
  data.push({
    block: vpc.CidrBlock,
    state: '',
  })
  // Add Assistance Cidr set
  vpc.AssistantCidrSet.forEach((x) => {
    data.push({
      block: x.CidrBlock,
      state: '',
    })
  })
  return data
}
