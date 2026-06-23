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
  GetInstancesCommand,
  GetInstancesRequest,
  Instance,
  LightsailClient,
} from '@aws-sdk/client-lightsail'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { listSupportedRegions } from './utils'

@Injectable()
export class LightsailInstanceService implements CloudResourceInterface {
  private logger = new Logger(LightsailInstanceService.name)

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
        // List Lightsail Instances from AWS (raw data)
        const response = await this.listInstances(integration, jobInfoId)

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

  async listInstances(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching LightSail Instances with name ${name} and id ${id}`,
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
        const instances = await this.listInstancesFromAWS(lightsailClient)

        for (const instance of instances) {
          const { arn, name } = instance
          instance['region'] = region
          instance['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            arn,
            region,
          )

          // We will use Tags for tagging, so we will remove the tags in the object so that the data is consistent
          if (Object.prototype.hasOwnProperty.call(instance, 'tags')) {
            delete instance.tags
          }

          const data = {
            cloudId: arn,
            name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: instance,
          }

          cloudData.push(data)
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching LightSail Instances with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching LightSail Instances with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listInstancesFromAWS(
    lightsailClient: LightsailClient,
  ): Promise<Array<Instance>> {
    const instances: Array<Instance> = []
    let nextPageToken: string | undefined = undefined

    do {
      const params: GetInstancesRequest = {
        pageToken: nextPageToken,
      }

      const command = new GetInstancesCommand(params)
      const response = await lightsailClient.send(command)

      const { nextPageToken: NextPageToken, instances: listInstances } =
        response
      nextPageToken = NextPageToken

      instances.push(...listInstances)
    } while (nextPageToken)
    return instances
  }
}
