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
import {
  LightsailClient,
  GetAlarmsCommand,
  GetAlarmsRequest,
  Alarm,
} from '@aws-sdk/client-lightsail'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { listSupportedRegions } from './utils'

@Injectable()
export class LightsailAlarmService implements CloudResourceInterface {
  private logger = new Logger(LightsailAlarmService.name)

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
        // List Lightsail Alarm from AWS (raw data)
        const response = await this.listAlarm(integration, jobInfoId)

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

  async listAlarm(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching LightSail Alarms with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    const supportedRegions = await listSupportedRegions(
      this.logger,
      enabledRegions,
      decryptedCredentials,
    )

    for (const region of supportedRegions) {
      try {
        const lightsailClient = new LightsailClient({
          region,
          credentials: decryptedCredentials,
        })
        const alarms = await this.listAlarmFromAWS(lightsailClient)

        for (const alarm of alarms) {
          const { arn, name } = alarm
          alarm['region'] = region

          const data = {
            cloudId: arn,
            name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: alarm,
          }
          cloudData.push(data)
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching LightSail Alarms with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching LightSail Alarms with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listAlarmFromAWS(
    lightsailClient: LightsailClient,
  ): Promise<Array<Alarm>> {
    const alarms: Array<Alarm> = []
    let nextPageToken: string | undefined = undefined

    do {
      const params: GetAlarmsRequest = {
        pageToken: nextPageToken,
      }

      const command = new GetAlarmsCommand(params)
      const response = await lightsailClient.send(command)

      const { nextPageToken: NextPageToken, alarms: listAlarm } = response
      nextPageToken = NextPageToken

      alarms.push(...listAlarm)
    } while (nextPageToken)
    return alarms
  }
}
