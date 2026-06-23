import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  ElasticBeanstalkClient,
  DescribeEnvironmentsCommand,
  EnvironmentDescription,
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
import { GetElastiBeanstalkEnvDto } from './dto/get-elastic-beanstalk-env.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsElasticBeanstalkEnvService
  implements CloudApiMethodsInterface<EnvironmentDescription>
{
  private logger = new Logger(AwsElasticBeanstalkEnvService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<EnvironmentDescription>> {
    const { id, orgId, credentials, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let elasticBeanstalkEnvs = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const applications = await this.getAwsBeanstalkEnvByRegion(
            credentials as CipherData,
            region,
          )

          applications.forEach((item: any) => {
            item.regionId = region
          })

          listRegionSyncSuccess.push(region)
          elasticBeanstalkEnvs = [...elasticBeanstalkEnvs, ...applications]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Elastic Beanstalk Env => ${elasticBeanstalkEnvs.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ELASTIC_BEANSTALK_ENV} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elastic Beanstalk Env orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: elasticBeanstalkEnvs,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsBeanstalkEnvByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<EnvironmentDescription[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new ElasticBeanstalkClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getElastiBeanstalkEnv(client, [])
  }

  private async getElastiBeanstalkEnv(
    client: ElasticBeanstalkClient,
    results: EnvironmentDescription[],
    nextToken?: string,
  ): Promise<EnvironmentDescription[]> {
    const dto = new GetElastiBeanstalkEnvDto(nextToken)
    const command = new DescribeEnvironmentsCommand(dto.toAwsParams())

    try {
      const { Environments, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(Environments)) {
        for (const Env of Environments) {
          const customEnv = Env as unknown as any
          let tags
          try {
            tags = await this.getAwsTagElasticBeanstalkApplicationByResourceArn(
              client,
              Env.EnvironmentArn,
            )
          } catch (error) {
            this.logger.warn(
              'Get Aws elastic beanstalk environment Tag failed ',
              error,
            )
          }
          customEnv.Tags = tags || []
          results = [...results, customEnv]
        }
      }
      if (NextToken) {
        return await this.getElastiBeanstalkEnv(client, results, NextToken)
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
        `Get tag for aws elastic beanstalk environment id ${resourceArn} => faild: `,
        e,
      )
    }
    return []
  }
}
