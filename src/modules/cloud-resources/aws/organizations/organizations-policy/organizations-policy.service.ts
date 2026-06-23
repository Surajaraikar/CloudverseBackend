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
  PolicySummary,
  OrganizationsClient,
  ListPoliciesCommand,
  DescribePolicyCommand,
  DescribePolicyCommandOutput,
  Root,
  ListRootsCommand,
  ListTagsForResourceCommand,
  Tag,
} from '@aws-sdk/client-organizations'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class OrganizationsPolicyService implements CloudResourceInterface {
  private logger = new Logger(OrganizationsPolicyService.name)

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
        // List Organizations Policies from AWS (raw data)
        const response = await this.getListOrganizationPolices(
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

  async getListOrganizationPolices(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Organizations Policies with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const region = AwsRegionsEnum.VIRGINIA
    try {
      const organizationsClient = new OrganizationsClient({
        region,
        credentials: decryptedCredentials,
      })
      const roots = await this.getListOrganizationRootFromAWS(
        organizationsClient,
      )
      for (const root of roots) {
        const filters = root.PolicyTypes.map((item) => item.Type)
        for (const filter of filters) {
          const policies = await this.getListOrganizationPoliciesFromAWS(
            organizationsClient,
            filter as string,
          )

          for (const policy of policies) {
            const policyDetail = await this.getPolicyCommandFromAWS(
              organizationsClient,
              policy.Id,
            )

            policy['region'] = region
            policy['Content'] = policyDetail.Policy.Content
            const tags = await this.listTags(organizationsClient, policy.Id)
            policy['Tags'] = tags.map((tag) => ({ [tag.Key]: tag.Value }))

            cloudData.push({
              cloudId: policy.Arn,
              name: policy.Name,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: policy,
            })
          }
        }
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching Organizations Policies with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching Organizations Policies with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getPolicyCommandFromAWS(
    organizationsClient: OrganizationsClient,
    policyId: string,
  ): Promise<DescribePolicyCommandOutput> {
    const params = {
      PolicyId: policyId,
    }

    const command = new DescribePolicyCommand(params)
    return organizationsClient.send(command)
  }

  private async getListOrganizationPoliciesFromAWS(
    organizationsClient: OrganizationsClient,
    filter: string,
  ): Promise<Array<PolicySummary>> {
    const policies: Array<PolicySummary> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListPoliciesCommand({
        NextToken: nextToken,
        Filter: filter,
      })
      const response = await organizationsClient.send(command)

      nextToken = response.NextToken

      policies.push(...response.Policies)
    } while (nextToken)
    return policies
  }

  private async getListOrganizationRootFromAWS(
    organizationsClient: OrganizationsClient,
  ): Promise<Array<Root>> {
    const roots: Array<Root> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListRootsCommand({
        NextToken: nextToken,
      })
      const response = await organizationsClient.send(command)

      nextToken = response.NextToken

      roots.push(...response.Roots)
    } while (nextToken)
    return roots
  }

  private async listTags(
    organizationsClient: OrganizationsClient,
    resourceId: string,
  ) {
    const tags: Array<Tag> = []
    try {
      let nextToken: string | undefined = undefined

      do {
        const command = new ListTagsForResourceCommand({
          NextToken: nextToken,
          ResourceId: resourceId,
        })
        const response = await organizationsClient.send(command)

        nextToken = response.NextToken

        tags.push(...response.Tags)
      } while (nextToken)
    } catch (error) {
      this.logger.warn(error)
    }

    return tags
  }
}
