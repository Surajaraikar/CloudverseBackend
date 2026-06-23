import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  ElasticBeanstalkClient,
  DescribeApplicationVersionsCommand,
  ApplicationVersionDescription,
} from '@aws-sdk/client-elastic-beanstalk'
import { ArrayUtils } from '@utils'
import { AwsRegions } from '@common/constants/region.constant'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { GetElastiBeanstalkVersionDto } from './dto/get-elastic-beanstalk-version.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsElasticBeanstalkVersionService
  implements CloudApiMethodsInterface<ApplicationVersionDescription>
{
  private logger = new Logger(AwsElasticBeanstalkVersionService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ApplicationVersionDescription>> {
    const { id, orgId, credentials, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let elastiBeanstalkVersions = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const applications = await this.getAwsBeanstalkVersionByRegion(
            credentials as CipherData,
            region,
          )

          applications.forEach((item: any) => {
            item.regionId = region
          })

          listRegionSyncSuccess.push(region)
          elastiBeanstalkVersions = [
            ...elastiBeanstalkVersions,
            ...applications,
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
          `[${orgId}] Total Current Elastic Beanstalk Version => ${elastiBeanstalkVersions.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ELASTIC_BEANSTALK_VERSION} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elastic Beanstalk Version orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: elastiBeanstalkVersions,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsBeanstalkVersionByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<ApplicationVersionDescription[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new ElasticBeanstalkClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getElastiBeanstalkVersion(client, [])
  }

  private async getElastiBeanstalkVersion(
    client: ElasticBeanstalkClient,
    results: ApplicationVersionDescription[],
    nextToken?: string,
  ): Promise<ApplicationVersionDescription[]> {
    const dto = new GetElastiBeanstalkVersionDto(nextToken)
    const command = new DescribeApplicationVersionsCommand(dto.toAwsParams())
    try {
      const { ApplicationVersions, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(ApplicationVersions)) {
        for (const version of ApplicationVersions) {
          const customApplicationVersion = version as unknown as any
          customApplicationVersion.Tags = []
          results = [...results, customApplicationVersion]
        }
      }
      if (NextToken) {
        return await this.getElastiBeanstalkVersion(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
