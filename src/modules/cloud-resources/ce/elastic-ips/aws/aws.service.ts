import {
  Address,
  DescribeAddressesCommand,
  EC2Client,
} from '@aws-sdk/client-ec2'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AwsRegions } from '../../../../../common/constants/region.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '../../../../../common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'
import { GetElasticIpsDto } from './dto/get-elastic-ips.dto'

@Injectable()
export class AwsCeElasticIpService
  implements CloudApiMethodsInterface<Address>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsCeElasticIpService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Address>> {
    const { credentials, orgId, id, name } = integration
    let cloudElasticIps = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const elasticIps = await this.getAwsCeElasticIpsByRegion(
            credentials as CipherData,
            region,
          )
          elasticIps.forEach((item: any) => {
            item.regionId = region
          })
          listRegionSyncSuccess.push(region)
          cloudElasticIps = [...cloudElasticIps, ...elasticIps]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Elastic Ip => ${cloudElasticIps.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAILED_TO_SYNC_INTEGRATION_ID}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync ElasticIp orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudElasticIps,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeElasticIpsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Address[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    const dto = new GetElasticIpsDto()
    const command = new DescribeAddressesCommand(dto.toAwsParams())
    const { Addresses } = await client.send(command)
    return Addresses
  }
}
