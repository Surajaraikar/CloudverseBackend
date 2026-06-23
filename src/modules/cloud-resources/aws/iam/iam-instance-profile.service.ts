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
  IAMClient,
  ListInstanceProfilesCommand,
  ListInstanceProfilesRequest,
  InstanceProfile,
} from '@aws-sdk/client-iam'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class IAMInstanceProfileService implements CloudResourceInterface {
  private logger = new Logger(IAMInstanceProfileService.name)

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
        // List IAM Instance Profile from AWS (raw data)
        const response = await this.listIAMInstanceProfile(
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

  async listIAMInstanceProfile(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching IAM Instance Profile with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const region = AwsRegionsEnum.VIRGINIA

    try {
      const iamClient = new IAMClient({
        region,
        credentials: decryptedCredentials,
      })
      const instanceProfiles = await this.listIAMInstanceProfileFromAWS(
        iamClient,
      )

      for (const instanceProfile of instanceProfiles) {
        const { Arn, InstanceProfileName } = instanceProfile
        instanceProfile['region'] = region
        instanceProfile['arn'] = Arn

        const data = {
          cloudId: Arn,
          name: InstanceProfileName,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: region,
          jobInfoId,
          variant: instanceProfile,
        }
        cloudData.push(data)
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Instance Profile with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Instance Profile with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listIAMInstanceProfileFromAWS(
    iamClient: IAMClient,
  ): Promise<Array<InstanceProfile>> {
    const instances: Array<InstanceProfile> = []
    let nextMarker: string | undefined = undefined
    let isTruncated: boolean = false

    do {
      const params: ListInstanceProfilesRequest = {
        ...(isTruncated && { Marker: nextMarker }),
      }

      const command = new ListInstanceProfilesCommand(params)
      const response = await iamClient.send(command)

      const {
        Marker: NextMarker,
        InstanceProfiles: listInstanceProfile,
        IsTruncated,
      } = response
      nextMarker = NextMarker
      isTruncated = IsTruncated

      instances.push(...listInstanceProfile)
    } while (isTruncated)
    return instances
  }
}
