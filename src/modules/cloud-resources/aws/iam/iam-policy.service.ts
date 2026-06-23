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
  ListPoliciesCommand,
  Policy,
  ListPoliciesRequest,
} from '@aws-sdk/client-iam'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class IAMPolicyService implements CloudResourceInterface {
  private logger = new Logger(IAMPolicyService.name)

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
        // List IAM Policies from AWS (raw data)
        const response = await this.listPolicy(integration, jobInfoId)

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

  async listPolicy(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching IAM Policies with name ${name} and id ${id}`,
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
      const policies = await this.listPolicyFromAWS(iamClient)

      for (const policy of policies) {
        const { Arn, PolicyName } = policy
        policy['region'] = region
        policy['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          Arn,
          region,
        )

        const data = {
          cloudId: Arn,
          name: PolicyName,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: region,
          jobInfoId,
          variant: policy,
        }
        cloudData.push(data)
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Policies with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Policies with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listPolicyFromAWS(
    iamClient: IAMClient,
  ): Promise<Array<Policy>> {
    const policies: Array<Policy> = []
    let nextMarker: string | undefined = undefined
    let isTruncated: boolean = false

    do {
      const params: ListPoliciesRequest = {
        ...(isTruncated && { Marker: nextMarker }),
      }

      const command = new ListPoliciesCommand(params)
      const response = await iamClient.send(command)

      nextMarker = response.Marker
      isTruncated = response.IsTruncated

      policies.push(...response.Policies)
    } while (isTruncated)
    return policies
  }
}
