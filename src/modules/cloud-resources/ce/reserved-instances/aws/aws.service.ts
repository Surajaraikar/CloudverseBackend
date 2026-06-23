import {
  DescribeReservedInstancesCommand,
  EC2Client,
  ReservedInstances,
  Snapshot,
} from '@aws-sdk/client-ec2'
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
import { GetReservedInstancesDto } from './dto/get-reserved-instances.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeReservedInstanceService
  implements CloudApiMethodsInterface<ReservedInstances>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsCeReservedInstanceService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ReservedInstances>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudReservedInstances = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const reservedInstances =
            await this.getAwsCeReservedInstancesByRegion(
              credentials as CipherData,
              region,
            )
          reservedInstances.forEach((item: any) => {
            item.regionId = region
          })

          listRegionSyncSuccess.push(region)
          cloudReservedInstances = [
            ...cloudReservedInstances,
            ...reservedInstances,
          ]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Reserved Instances => ${cloudReservedInstances.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RESERVED_INSTANCE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Reserved Instances orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }
    return {
      cloudData: cloudReservedInstances,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeReservedInstancesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Snapshot[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsReservedInstances(client, [])
  }

  private async getAwsReservedInstances(
    client: EC2Client,
    results: ReservedInstances[],
  ): Promise<ReservedInstances[]> {
    const dto = new GetReservedInstancesDto()
    const command = new DescribeReservedInstancesCommand(dto.toAwsParams())
    try {
      const { ReservedInstances } = await client.send(command)

      if (!ArrayUtils.isEmpty(ReservedInstances)) {
        ReservedInstances.forEach((reservedInstances) => {
          results = [...results, reservedInstances]
        })
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
