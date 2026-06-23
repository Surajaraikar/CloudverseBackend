import {
  DescribeLoadBalancersCommand,
  ElasticLoadBalancingV2,
  LoadBalancer,
  DescribeTagsCommand,
} from '@aws-sdk/client-elastic-load-balancing-v2'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsRegions } from '@common/constants/region.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { GetLoadBalancersDto } from './dto/get-load-balancers.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeLoadBalancerService
  implements CloudApiMethodsInterface<LoadBalancer>
{
  private logger = new Logger(AwsCeLoadBalancerService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<LoadBalancer>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudLoadBalancers = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const loadBalancers = await this.getAwsCeLoadBalancersByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudLoadBalancers = [...cloudLoadBalancers, ...loadBalancers]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Load Balancer => ${cloudLoadBalancers.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_LOAD_BALANCER} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Load Balancer orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudLoadBalancers,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeLoadBalancersByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<LoadBalancer[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new ElasticLoadBalancingV2({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsLoadBalancers(client, [])
  }

  private async getAwsLoadBalancers(
    client: ElasticLoadBalancingV2,
    results: LoadBalancer[],
    nextMarker?: string,
  ): Promise<LoadBalancer[]> {
    const dto = new GetLoadBalancersDto([], nextMarker)
    const command = new DescribeLoadBalancersCommand(dto.toAwsParams())
    try {
      const { LoadBalancers, NextMarker } = await client.send(command)

      if (!ArrayUtils.isEmpty(LoadBalancers)) {
        for (const loadBalancer of LoadBalancers) {
          const listTagCommand = new DescribeTagsCommand({
            ResourceArns: [loadBalancer.LoadBalancerArn],
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws LoadBalancer Tag failed ', error)
          }
          const loadBalancerWithTag = loadBalancer as any
          loadBalancerWithTag.Tags = rs?.TagDescriptions?.[0]?.Tags || []

          results = [...results, loadBalancerWithTag]
        }
      }
      if (NextMarker) {
        return await this.getAwsLoadBalancers(client, results, NextMarker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
