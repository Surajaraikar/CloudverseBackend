import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  ElasticBeanstalkClient,
  DescribeApplicationsCommand,
  ApplicationDescription,
  ListTagsForResourceCommand,
  Tag,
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
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsElasticBeanstalkService
  implements CloudApiMethodsInterface<ApplicationDescription>
{
  private logger = new Logger(AwsElasticBeanstalkService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ApplicationDescription>> {
    const { id, orgId, credentials, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let elastiBeanstalk = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const applications = await this.getAwsBeanstalkApplicationByRegion(
            credentials as CipherData,
            region,
          )

          applications.forEach((item: any) => {
            item.regionId = region
          })

          listRegionSyncSuccess.push(region)
          elastiBeanstalk = [...elastiBeanstalk, ...applications]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Elastic Beanstalk Application => ${elastiBeanstalk.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ELASTIC_BEANSTALK_APPLICATION} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elastic Beanstalk Application orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: elastiBeanstalk,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsBeanstalkApplicationByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<ApplicationDescription[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new ElasticBeanstalkClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getElastiBeanstalk(client, [])
  }

  private async getElastiBeanstalk(
    client: ElasticBeanstalkClient,
    results: ApplicationDescription[],
  ): Promise<ApplicationDescription[]> {
    const command = new DescribeApplicationsCommand({})
    try {
      const { Applications } = await client.send(command)

      if (!ArrayUtils.isEmpty(Applications)) {
        for (const Application of Applications) {
          const customApplication = Application as unknown as any
          let tags
          try {
            tags = await this.getAwsTagElasticBeanstalkApplicationByResourceArn(
              client,
              Application.ApplicationArn,
            )
          } catch (error) {
            this.logger.warn(
              'Get Aws elastic beanstalk application Tag failed ',
              error,
            )
          }
          customApplication.Tags = tags || []
          results = [...results, customApplication]
        }
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagElasticBeanstalkApplicationByResourceArn(
    client: ElasticBeanstalkClient,
    resourceArn: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForResourceCommand({
      ResourceArn: resourceArn,
    })
    try {
      const { ResourceTags } = await client.send(command)

      if (ResourceTags) {
        return ResourceTags
      }
    } catch (e) {
      this.logger.warn(
        `Get tag for aws elastic beanstalk application id ${resourceArn} => faild: `,
        e,
      )
    }
    return []
  }
}
