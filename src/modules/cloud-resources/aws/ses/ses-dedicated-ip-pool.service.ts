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
  DedicatedIpPool,
  GetDedicatedIpPoolCommand,
  ListDedicatedIpPoolsCommand,
  SESv2Client,
} from '@aws-sdk/client-sesv2'

@Injectable()
export class SESDedicatedIpPoolService implements CloudResourceInterface {
  private logger = new Logger(SESDedicatedIpPoolService.name)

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
        // List SES Dedicated IP Pool from AWS (raw data)
        const response = await this.listDedicatedIpPools(integration, jobInfoId)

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

  async listDedicatedIpPools(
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
      `Job ${jobInfoId} - Fetching SES Dedicated IP Pool with name ${name} and id ${id}`,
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

        const dedicatedIpPools = await this.listDedicatedIpPoolsFromAWS(
          sesV2Client,
        )

        for (const dedicatedIpPool of dedicatedIpPools) {
          const dedicatedIpPoolDetail = await this.getDedicatedIpPoolFromAWS(
            sesV2Client,
            dedicatedIpPool,
          )

          // Build ARN
          const arn = `arn:aws:ses:${region}:${cloudIdentity}:dedicated-ip-pool/${dedicatedIpPoolDetail.PoolName}`

          dedicatedIpPoolDetail['arn'] = arn
          dedicatedIpPoolDetail['region'] = region

          cloudData.push({
            cloudId: arn,
            name: dedicatedIpPoolDetail.PoolName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: dedicatedIpPoolDetail,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching SES Dedicated Ip with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching SES Dedicated Ip with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listDedicatedIpPoolsFromAWS(
    sesV2Client: SESv2Client,
  ): Promise<Array<string>> {
    const dedicatedIpPools: Array<string> = []
    let nextToken: string | undefined

    do {
      const params = {
        NextToken: nextToken,
      }

      const command = new ListDedicatedIpPoolsCommand(params)
      const response = await sesV2Client.send(command)
      dedicatedIpPools.push(...response.DedicatedIpPools)
      nextToken = response.NextToken
    } while (nextToken)
    return dedicatedIpPools
  }

  private async getDedicatedIpPoolFromAWS(
    sesV2Client: SESv2Client,
    dedicatedIpPool: string,
  ): Promise<DedicatedIpPool> {
    const params = {
      PoolName: dedicatedIpPool,
    }

    const command = new GetDedicatedIpPoolCommand(params)
    const response = await sesV2Client.send(command)
    return response.DedicatedIpPool
  }
}
