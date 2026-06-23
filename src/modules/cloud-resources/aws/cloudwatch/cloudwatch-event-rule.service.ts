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
  CloudWatchEventsClient,
  ListRulesCommand,
  Rule,
} from '@aws-sdk/client-cloudwatch-events'
import { ListRulesCommandInput } from '@aws-sdk/client-cloudwatch-events/dist-types/commands/ListRulesCommand'

@Injectable()
export class CloudwatchEventRuleService implements CloudResourceInterface {
  private logger = new Logger(CloudwatchEventRuleService.name)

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
        // List CloudWatch Event Rule from AWS (raw data)
        const response = await this.listEventRules(integration, jobInfoId)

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

  async listEventRules(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Cloudwatch Event Rule with name ${name} and id ${id}`,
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
        const cloudWatchClient = new CloudWatchEventsClient({
          region,
          credentials: decryptedCredentials,
        })
        const rules = await this.listEventRulesFromAWS(cloudWatchClient)

        for (const rule of rules) {
          rule['region'] = region
          rule['arn'] = rule.Arn
          rule['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            rule.Arn,
            region,
          )

          cloudData.push({
            cloudId: rule.Arn,
            name: rule.Name,
            resourceState: rule.State as ResourceDataState,
            regionId: region,
            jobInfoId,
            variant: rule,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Cloudwatch Event Rule with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Cloudwatch Event Rule with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listEventRulesFromAWS(
    cloudWatchEventsClient: CloudWatchEventsClient,
  ): Promise<Array<Rule>> {
    const rules: Array<Rule> = []
    let nextToken: string | undefined = undefined

    do {
      const params: ListRulesCommandInput = {
        NextToken: nextToken,
      }

      const command = new ListRulesCommand(params)
      const response = await cloudWatchEventsClient.send(command)

      nextToken = response.NextToken

      rules.push(...response.Rules)
    } while (nextToken)
    return rules
  }
}
