import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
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
import {
  WAFV2Client,
  GetRuleGroupCommand,
  GetRuleGroupCommandOutput,
  RuleGroupSummary,
  ListRuleGroupsCommand,
} from '@aws-sdk/client-wafv2'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { EnumWAFScope } from '../enums'

@Injectable()
export class WAFV2RuleGroupService implements CloudResourceInterface {
  private logger = new Logger(WAFV2RuleGroupService.name)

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
        // List from AWS (raw data)
        const response = await this.getListWAFV2RuleGroup(
          integration,
          jobInfoId,
        )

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

  async getListWAFV2RuleGroup(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching WAF V2 RuleGroup with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    const scopes = [EnumWAFScope.REGIONAL]

    for (const region of enabledRegions) {
      try {
        const wafV2Client = new WAFV2Client({
          region,
          credentials: decryptedCredentials,
        })
        for (const scope of scopes) {
          const elements = await this.getListRuleGroupFromAWS(
            wafV2Client,
            scope,
          )

          for (const el of elements) {
            const { RuleGroup, LockToken } = await this.getRuleGroupFromAWS(
              wafV2Client,
              el,
              scope,
            )

            const ruleGroup = { ...RuleGroup, LockToken }

            ruleGroup['region'] = region
            ruleGroup['Scope'] = scope
            ruleGroup['arn'] = ruleGroup.ARN
            ruleGroup['Tags'] = await this.clientAccountService.listTagsByArn(
              integration,
              ruleGroup.ARN,
              region,
            )

            cloudData.push({
              cloudId: ruleGroup.ARN,
              name: ruleGroup.Name,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: ruleGroup,
            })
          }

          listRegionSyncSuccess.push(region)
        }
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching WAF V2 RuleGroup with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching WAF V2 RuleGroup with name ${name} and id ${id} in region ${region}, error ${error}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching WAF V2 RuleGroup with name ${name} and id ${id}, error messages: ${errorMessages.join(
          ', ',
        )}`,
      )
    }
    console.log({
      cloudData: JSON.stringify(cloudData),
    })
    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getRuleGroupFromAWS(
    wafV2Client: WAFV2Client,
    item: RuleGroupSummary,
    scope: EnumWAFScope,
  ): Promise<GetRuleGroupCommandOutput> {
    const command = new GetRuleGroupCommand({
      Id: item.Id,
      Name: item.Name,
      ARN: item.ARN,
      Scope: scope,
    })
    const response = await wafV2Client.send(command)
    return response
  }

  private async getListRuleGroupFromAWS(
    wafV2Client: WAFV2Client,
    scope: EnumWAFScope,
  ): Promise<Array<RuleGroupSummary>> {
    const entitiesList: Array<RuleGroupSummary> = []
    let nextMarker: string | undefined = undefined

    do {
      const command = new ListRuleGroupsCommand({
        Scope: scope,
        NextMarker: nextMarker,
      })
      const response = await wafV2Client.send(command)

      nextMarker = response.NextMarker

      entitiesList.push(...response.RuleGroups)
    } while (nextMarker)
    return entitiesList
  }
}
