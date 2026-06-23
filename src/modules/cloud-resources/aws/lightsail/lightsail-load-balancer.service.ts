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
  GetLoadBalancersCommand,
  GetLoadBalancersRequest,
  LoadBalancer,
} from '@aws-sdk/client-lightsail'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { listSupportedRegions } from './utils'

@Injectable()
export class LightsailLoadBalancerService implements CloudResourceInterface {
  private logger = new Logger(LightsailLoadBalancerService.name)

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
        // List Lightsail Load Balancer from AWS (raw data)
        const response = await this.listLoadBalancer(integration, jobInfoId)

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

  async listLoadBalancer(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching LightSail Load Balancers with name ${name} and id ${id}`,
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
        const loadBalancers = await this.listLoadBalancerFromAWS(
          lightsailClient,
        )

        for (const loadBalancer of loadBalancers) {
          const { arn, name } = loadBalancer
          loadBalancer['region'] = region
          loadBalancer['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            arn,
            region,
          )

          // We will use Tags for tagging, so we will remove the tags in the object so that the data is consistent
          if (Object.prototype.hasOwnProperty.call(loadBalancer, 'tags')) {
            delete loadBalancer.tags
          }

          const data = {
            cloudId: arn,
            name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: loadBalancer,
          }
          cloudData.push(data)
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching LightSail Load Balancers with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching LightSail Load Balancers with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listLoadBalancerFromAWS(
    lightsailClient: LightsailClient,
  ): Promise<Array<LoadBalancer>> {
    const loadBalancers: Array<LoadBalancer> = []
    let nextPageToken: string | undefined = undefined

    do {
      const params: GetLoadBalancersRequest = {
        pageToken: nextPageToken,
      }

      const command = new GetLoadBalancersCommand(params)
      const response = await lightsailClient.send(command)

      const { nextPageToken: NextPageToken, loadBalancers: listLoadBalancer } =
        response
      nextPageToken = NextPageToken

      loadBalancers.push(...listLoadBalancer)
    } while (nextPageToken)
    return loadBalancers
  }
}
