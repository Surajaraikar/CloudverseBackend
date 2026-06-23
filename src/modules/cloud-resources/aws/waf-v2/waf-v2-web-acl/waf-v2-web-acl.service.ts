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
  GetWebACLCommand,
  GetWebACLCommandOutput,
  WebACLSummary,
  ListWebACLsCommand,
} from '@aws-sdk/client-wafv2'
import { EnumWAFScope } from '../enums'

@Injectable()
export class WAFV2WebACLService implements CloudResourceInterface {
  private logger = new Logger(WAFV2WebACLService.name)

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
        const response = await this.getListWAFV2WebACL(integration, jobInfoId)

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

  async getListWAFV2WebACL(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching WAF V2 WebACL with name ${name} and id ${id}`,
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
          const elements = await this.getListWebACLFromAWS(wafV2Client, scope)

          for (const el of elements) {
            const { WebACL, ApplicationIntegrationURL, LockToken } =
              await this.getWebACLFromAWS(wafV2Client, el, scope)

            const webACL = { ...WebACL, ApplicationIntegrationURL, LockToken }

            webACL['Scope'] = scope
            webACL['region'] = region
            webACL['arn'] = webACL.ARN
            webACL['Tags'] = await this.clientAccountService.listTagsByArn(
              integration,
              webACL.ARN,
              region,
            )

            cloudData.push({
              cloudId: webACL.ARN,
              name: webACL.Name,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: webACL,
            })
          }

          listRegionSyncSuccess.push(region)
        }
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching WAF V2 WebACL with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching WAF V2 WebACL with name ${name} and id ${id} in region ${region}, error ${error}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching WAF V2 WebACL with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getWebACLFromAWS(
    wafV2Client: WAFV2Client,
    item: WebACLSummary,
    scope: EnumWAFScope,
  ): Promise<GetWebACLCommandOutput> {
    const command = new GetWebACLCommand({
      Scope: scope,
      Id: item.Id,
      Name: item.Name,
    })
    const response = await wafV2Client.send(command)
    return response
  }

  private async getListWebACLFromAWS(
    wafV2Client: WAFV2Client,
    scope: EnumWAFScope,
  ): Promise<Array<WebACLSummary>> {
    const entitiesList: Array<WebACLSummary> = []
    let nextMarker: string | undefined = undefined

    do {
      const command = new ListWebACLsCommand({
        Scope: scope,
        NextMarker: nextMarker,
      })
      const response = await wafV2Client.send(command)

      nextMarker = response.NextMarker

      entitiesList.push(...response.WebACLs)
    } while (nextMarker)
    return entitiesList
  }
}
