import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { Injectable, Logger } from '@nestjs/common'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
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
  GetConfigurationSetCommand,
  ListConfigurationSetsCommand,
  SESv2Client,
} from '@aws-sdk/client-sesv2'

@Injectable()
export class SESConfigurationSetService implements CloudResourceInterface {
  private logger = new Logger(SESConfigurationSetService.name)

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
        // List SES Configuration Set from AWS (raw data)
        const response = await this.listConfigurationSets(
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

  async listConfigurationSets(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching SES Configuration Set with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    for (const region of enabledRegions) {
      try {
        const sesV2Client = new SESv2Client({
          region,
          credentials: decryptedCredentials,
        })
        const configurationSets = await this.listConfigurationSetsFromAWS(
          sesV2Client,
        )

        for (const configurationSetName of configurationSets) {
          const configurationSet = await this.getConfigurationSetFromAWS(
            sesV2Client,
            configurationSetName,
          )

          const arn = `arn:aws:ses:${region}:${cloudIdentity}:configuration-set/${configurationSetName}`

          configurationSet['arn'] = arn
          configurationSet['region'] = region

          cloudData.push({
            cloudId: arn,
            name: configurationSetName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: configurationSet,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching SES Configuration Set with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching SES Configuration Set with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listConfigurationSetsFromAWS(
    sesV2Client: SESv2Client,
  ): Promise<Array<string>> {
    let configurationSets: Array<string> = []
    let nextToken: string | undefined

    do {
      const params = {
        NextToken: nextToken,
      }

      const command = new ListConfigurationSetsCommand(params)
      const response = await sesV2Client.send(command)

      configurationSets = [...configurationSets, ...response.ConfigurationSets]
      nextToken = response.NextToken
    } while (nextToken)

    return configurationSets
  }

  private async getConfigurationSetFromAWS(
    sesV2Client: SESv2Client,
    configurationSetName: string,
  ): Promise<any> {
    const params = {
      ConfigurationSetName: configurationSetName,
    }

    const command = new GetConfigurationSetCommand(params)
    return sesV2Client.send(command)
  }
}
