import { Injectable, Logger } from '@nestjs/common'
import { Integration, ResourceData } from '@prisma/client'
import { PrismaService } from '../../../prisma/prisma.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AwsCeNatGatewayService } from './aws/aws.service'
import AwsCeNatGatewayTransform from '@common/transforms/aws/ce-nat-gateway.transform'
import {
  VPC_RESOURCE_TYPE_ID,
  SUBNET_RESOURCE_TYPE_ID,
} from '@common/constants/threshold.constant'

@Injectable()
export class NatGatewayService implements CloudResourceInterface {
  constructor(
    private readonly awsCeNatGatewayService: AwsCeNatGatewayService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(NatGatewayService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    if (![CloudProvider.AWS].includes(provider)) {
      return []
    }

    const vpcs = await this.prisma.resourceData.findMany({
      where: {
        jobInfo: {
          integrationId: integration.id,
          resourceTypeId: VPC_RESOURCE_TYPE_ID,
        },
      },
    })

    const vpcsByRegion = vpcs.reduce((acc, vpc) => {
      acc[vpc.regionId] = [...(acc[vpc.regionId] || []), vpc]
      return acc
    }, {})

    const awsNatGateways = await this.awsCeNatGatewayService.fetchAll(
      integration,
      vpcsByRegion,
    )

    const awsTransformNatGateways = []
    if (awsNatGateways?.cloudData && awsNatGateways.cloudData.length > 0) {
      const subnetIds = Array.from(
        new Set(awsNatGateways.cloudData.map((i) => i.SubnetId)),
      )
      const subnets = await this.prisma.resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
            resourceTypeId: SUBNET_RESOURCE_TYPE_ID,
          },
          cloudId: {
            in: subnetIds,
          },
        },
      })

      const subnetLocations = subnets.reduce((acc, subnet) => {
        acc[subnet.cloudId] = {
          regionId: subnet.regionId,
          zoneId: subnet.zoneId,
        }
        return acc
      }, {})

      for (const natGateway of awsNatGateways.cloudData) {
        const transformNatGateway = await AwsCeNatGatewayTransform(
          natGateway,
          subnetLocations,
        )
        awsTransformNatGateways.push({
          ...transformNatGateway,
          jobInfoId,
        })
      }
    }

    return {
      cloudData: awsTransformNatGateways,
      regions: awsNatGateways.regions,
      syncStatus: awsNatGateways.syncStatus,
    }
  }

  private async _getResourceByCloudId(
    orgId: number,
    integrationId: number,
    cloudId?: string,
  ): Promise<ResourceData> {
    if (!cloudId) return null
    return await this.prisma.resourceData.findFirst({
      where: {
        jobInfo: {
          integration: {
            id: integrationId,
            orgId,
            ...VALID_INTEGRATION_WHERE,
          },
        },
        cloudId,
      },
    })
  }
}
