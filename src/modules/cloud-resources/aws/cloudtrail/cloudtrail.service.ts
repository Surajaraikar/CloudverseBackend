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
  CloudTrailClient,
  ListTrailsCommand,
  ListTrailsRequest,
  TrailInfo,
} from '@aws-sdk/client-cloudtrail'

@Injectable()
export class CloudTrailService implements CloudResourceInterface {
  private logger = new Logger(CloudTrailService.name)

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
        // List CloudWatch Logs from AWS (raw data)
        const response = await this.listTrails(integration, jobInfoId)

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

  async listTrails(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching CloudTrail with name ${name} and id ${id}`,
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
        const cloudTrailClient = new CloudTrailClient({
          region,
          credentials: decryptedCredentials,
        })
        const listTrails = await this.listTrailsFromAWS(cloudTrailClient)

        for (const trail of listTrails) {
          trail['region'] = region
          trail['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            trail.TrailARN,
            region,
          )

          if (trail?.HomeRegion === region) {
            cloudData.push({
              cloudId: trail.TrailARN,
              name: trail.Name,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: trail,
            })
          }
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching CloudTrail with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching CloudTrail with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listTrailsFromAWS(
    cloudTrailClient: CloudTrailClient,
  ): Promise<Array<TrailInfo>> {
    const logGroups: Array<TrailInfo> = []
    let nextToken: string | undefined = undefined

    do {
      const params: ListTrailsRequest = {
        NextToken: nextToken,
      }

      const command = new ListTrailsCommand(params)
      const response = await cloudTrailClient.send(command)

      nextToken = response.NextToken

      logGroups.push(...response.Trails)
    } while (nextToken)
    return logGroups
  }
}
