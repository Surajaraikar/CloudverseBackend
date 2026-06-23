import { NatGateway } from '@aws-sdk/client-ec2'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default async function AwsCeNatGatewayTransform(
  natGateway: NatGateway,
  subnetLocations: any,
): Promise<ResourceDataInterface> {
  const { NatGatewayId, Tags, State, SubnetId } = natGateway

  return {
    cloudId: NatGatewayId,
    name: Tags?.find((i) => i.Key === 'Name')?.Value || NatGatewayId,
    variant: natGateway,
    resourceState:
      (State &&
        ResourceStateMapper.NAT_GATEWAY.AWS[State.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId: subnetLocations[SubnetId]?.regionId,
    zoneId: subnetLocations[SubnetId]?.zoneId,
  }
}
