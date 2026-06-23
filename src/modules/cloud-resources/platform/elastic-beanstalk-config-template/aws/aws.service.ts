import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  ElasticBeanstalkClient,
  DescribeConfigurationSettingsCommand,
  ApplicationVersionDescription,
  ConfigurationSettingsDescription,
  DescribeEnvironmentsCommand,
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
import { GetElastiBeanstalkConfigTemplateDto } from './dto/get-elastic-beanstalk-config-template.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsElasticBeanstalkConfigTemplateService
  implements CloudApiMethodsInterface<ApplicationVersionDescription>
{
  private logger = new Logger(AwsElasticBeanstalkConfigTemplateService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ConfigurationSettingsDescription>> {
    const { id, orgId, credentials, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let elastiBeanstalkConfigTemplates = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const envs = await this.getAwsBeanstalkEnvByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          elastiBeanstalkConfigTemplates = [
            ...elastiBeanstalkConfigTemplates,
            ...envs,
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
          `[${orgId}] Total Current Elastic Beanstalk Config Template => ${elastiBeanstalkConfigTemplates.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ELASTIC_BEANSTALK_CONFIG_TEMPLATE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Elastic Beanstalk Config Template orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: elastiBeanstalkConfigTemplates,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsBeanstalkEnvByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<ConfigurationSettingsDescription[]> {
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new ElasticBeanstalkClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getElastiBeanstalkEnv(client, [], region)
  }

  private async getElastiBeanstalkEnv(
    client: ElasticBeanstalkClient,
    results: ConfigurationSettingsDescription[],
    region: string,
    nextToken?: string,
  ): Promise<ConfigurationSettingsDescription[]> {
    const command = new DescribeEnvironmentsCommand({})

    try {
      const { Environments, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(Environments)) {
        for (const Env of Environments) {
          const { EnvironmentName, ApplicationName } = Env
          let configTemplates = await this.getElastiBeanstalkConfigTemplate(
            client,
            ApplicationName,
            EnvironmentName,
          )
          if (!ArrayUtils.isEmpty(configTemplates)) {
            configTemplates = configTemplates.map((item: any) => {
              item.regionId = region
              return item
            })
            results = [...results, ...configTemplates]
          }
        }
      }
      if (NextToken) {
        return await this.getElastiBeanstalkEnv(
          client,
          results,
          region,
          NextToken,
        )
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getElastiBeanstalkConfigTemplate(
    client: ElasticBeanstalkClient,
    ApplicationName: string,
    EnvironmentName: string,
  ): Promise<ConfigurationSettingsDescription[]> {
    try {
      const input = new GetElastiBeanstalkConfigTemplateDto(
        ApplicationName,
        EnvironmentName,
      )
      const command = new DescribeConfigurationSettingsCommand(
        input.toAwsParams(),
      )
      const { ConfigurationSettings } = await client.send(command)
      return ConfigurationSettings
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
