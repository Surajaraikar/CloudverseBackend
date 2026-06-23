import { Integration } from '@prisma/client'
import {
  InternalServerErrorException,
  Logger,
  Injectable,
} from '@nestjs/common'
import {
  DescribeNatGatewaysCommand,
  EC2Client,
  NatGateway,
} from '@aws-sdk/client-ec2'
import { AwsRegions } from '@common/constants/region.constant'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { GetNatGatewaysDto } from './dto/get-nat-gateways.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeNatGatewayService
  implements CloudApiMethodsInterface<NatGateway>
{
  constructor(private readonly securityService: SecurityService) {}
  private readonly logger = new Logger(AwsCeNatGatewayService.name)

  async fetchAll(
    integration: Integration,
    vpcsByRegion: any,
  ): Promise<CloudDataResponseInterface<NatGateway>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudNatGateways = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS

    const regions = Object.keys(vpcsByRegion)
    try {
      for (const region of regions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const natGateways = await this.getAwsCeNatGatewaysByRegion(
            credentials as CipherData,
            region,
            vpcsByRegion[region],
          )

          listRegionSyncSuccess.push(region)
          cloudNatGateways = [...cloudNatGateways, ...natGateways]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Nat Gateway => ${cloudNatGateways.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_NAT_GATEWAY} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync NAT Gateways orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudNatGateways,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeNatGatewaysByRegion(
    credentials: CipherData,
    region: string,
    vpcs: any,
  ): Promise<NatGateway[]> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as AwsCredentialsInterface
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsNatGateways(client, vpcs, [])
  }

  private async getAwsNatGateways(
    client: EC2Client,
    vpcs: any,
    results: NatGateway[],
    nextToken?: string,
  ): Promise<NatGateway[]> {
    const input = {
      Filter: [
        {
          Name: 'vpc-id',
          Values: vpcs.map((vpc) => vpc.cloudId),
        },
      ],
    }
    const command = new DescribeNatGatewaysCommand(input)
    try {
      const { NatGateways, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(NatGateways)) {
        NatGateways.forEach((natGateway) => {
          results = [...results, natGateway]
        })
      }
      if (NextToken) {
        return await this.getAwsNatGateways(client, vpcs, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
