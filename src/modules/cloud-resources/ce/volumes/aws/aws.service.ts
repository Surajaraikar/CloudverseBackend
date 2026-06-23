import { DescribeVolumesCommand, EC2Client, Volume } from '@aws-sdk/client-ec2'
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
import { SecurityService } from '../../../../security/security.service'
import { GetVolumesDto } from './dto/get-volumes.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeVolumeService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(AwsCeVolumeService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Volume>> {
    const { credentials, orgId, id, name } = integration

    let cloudVolumes = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const volumes = await this.getAwsCeVolumesByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudVolumes = [...cloudVolumes, ...volumes]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Volume => ${cloudVolumes.length}`,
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
        `Failed to sync Volume orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudVolumes,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeVolumesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Volume[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })

    return await this.recursivelyGetAwsCeVolumes(client, [])
  }

  /**
   *
   * @param client
   * @param nextToken
   * @param results
   */
  private async recursivelyGetAwsCeVolumes(
    client: EC2Client,
    results: Volume[],
    nextToken?: string,
  ): Promise<Volume[]> {
    const dto = new GetVolumesDto(nextToken)
    const command = new DescribeVolumesCommand(dto.toAwsParams())
    try {
      const { Volumes: volumes, NextToken } = await client.send(command)
      results = [...results, ...volumes]
      if (NextToken) {
        return await this.recursivelyGetAwsCeVolumes(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
