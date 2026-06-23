import { Injectable, Logger } from '@nestjs/common'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudProvider,
  Integration,
  JobStatus,
  ResourceDataState,
} from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ConfigServiceClient,
  DescribeConfigRulesCommand,
  ConfigRule,
  DescribeConfigRulesRequest,
} from '@aws-sdk/client-config-service'

@Injectable()
export class ConfigRuleService implements CloudResourceInterface {
  private logger = new Logger(ConfigRuleService.name)

  constructor(
    private readonly clientAccountService: ClientAccountService,
    private readonly securityService: SecurityService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        // ListConfig Rule from AWS (raw data)
        const response = await this.listConfigRule(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: response.cloudData,
          regions: response.regions,
          syncStatus: response.syncStatus,
        }
      }
      default:
        this.logger.debug(`Job ${jobInfoId} not implement in ${provider}`)
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listConfigRule(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - FetchingConfig Rule with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    for (const region of enabledRegions) {
      try {
        const client = new ConfigServiceClient({
          region,
          credentials: decryptedCredentials,
        })
        const rules = await this.listConfigRuleFromAWS(client)

        this.logger.debug(`rules ${JSON.stringify(rules)}`)

        for (const rule of rules) {
          const { ConfigRuleArn, ConfigRuleName } = rule
          rule['region'] = region
          rule['arn'] = ConfigRuleArn
          rule['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            ConfigRuleArn,
            region,
          )

          cloudData.push({
            cloudId: ConfigRuleArn,
            name: ConfigRuleName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: rule,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetchingConfig Rule with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetchingConfig Rule with name ${name} and id ${id}, error messages: ${errorMessages.join(
          ', ',
        )}`,
      )
    }

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async listConfigRuleFromAWS(
    client: ConfigServiceClient,
  ): Promise<Array<ConfigRule>> {
    const apps: Array<ConfigRule> = []
    let nextToken: string | undefined = undefined

    do {
      const params: DescribeConfigRulesRequest = {
        NextToken: nextToken,
      }

      const command = new DescribeConfigRulesCommand(params)
      const response = await client.send(command)

      nextToken = response.NextToken

      apps.push(...response.ConfigRules)
    } while (nextToken)
    return apps
  }
}
