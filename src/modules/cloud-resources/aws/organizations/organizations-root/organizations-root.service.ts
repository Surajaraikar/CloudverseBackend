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
  Root,
  Child,
  OrganizationsClient,
  ListRootsCommand,
  ListChildrenCommand,
} from '@aws-sdk/client-organizations'
import { EnumOrganizationsChildType } from '@common/enums/aws-enum'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class OrganizationsRootService implements CloudResourceInterface {
  private logger = new Logger(OrganizationsRootService.name)

  constructor(
    private readonly clientAccountService: ClientAccountService,
    private readonly securityService: SecurityService,
  ) {}

  // Note: Organization Heirarchy:
  // - Roots
  // -- Organization Units
  // --- Accounts
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        // List Organizations Root from AWS (raw data)
        const response = await this.getListOrganizationsRoot(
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

  async getListOrganizationsRoot(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Organizations Root with name ${name} and id ${id}`,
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
        const accounts = await this.getListChildrenByUnitFromAWS(
          organizationsClient,
          root.Id,
          EnumOrganizationsChildType.Account,
        )

        const units = await this.getListChildrenByUnitFromAWS(
          organizationsClient,
          root.Id,
          EnumOrganizationsChildType.OrganizationalUnit,
        )

        root['region'] = region
        root['ChildrenAccounts'] = accounts
        root['ChildrenUnits'] = units
        root['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          root.Arn,
          region,
        )

        cloudData.push({
          cloudId: root.Arn,
          name: root.Name,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: region,
          jobInfoId,
          variant: root,
        })
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Organizations Root with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Organizations Root with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListChildrenByUnitFromAWS(
    organizationsClient: OrganizationsClient,
    parentId: string,
    type: EnumOrganizationsChildType,
  ) {
    const children: Array<Child> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListChildrenCommand({
        NextToken: nextToken,
        ParentId: parentId,
        ChildType: type,
      })
      const response = await organizationsClient.send(command)

      nextToken = response.NextToken

      children.push(...response.Children)
    } while (nextToken)
    return children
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
}
