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
  OrganizationalUnit,
  Child,
  OrganizationsClient,
  ListOrganizationalUnitsForParentCommand,
  ListAccountsForParentCommand,
  Root,
  ListRootsCommand,
} from '@aws-sdk/client-organizations'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class OrganizationsUnitService implements CloudResourceInterface {
  private logger = new Logger(OrganizationsUnitService.name)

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
        // List Organizations Unit from AWS (raw data)
        const response = await this.getListOrganizationsUnit(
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

  async getListOrganizationsUnit(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Organizations Unit with name ${name} and id ${id}`,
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
        const units = await this.getListOrganizationsUnitFromAWS(
          organizationsClient,
          root.Id,
        )

        for (const unit of units) {
          const children = await this.getListChildrenByUnitIdFromAWS(
            organizationsClient,
            unit.Id,
          )

          unit['parentId'] = root.Id
          unit['region'] = region
          unit['Children'] = children
          unit['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            unit.Arn,
            region,
          )

          cloudData.push({
            cloudId: unit.Arn,
            name: unit.Name,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: unit,
          })
        }
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Organizations Unit with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Organizations Unit with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListChildrenByUnitIdFromAWS(
    organizationsClient: OrganizationsClient,
    parentId: string,
  ) {
    const children: Array<Child> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListAccountsForParentCommand({
        NextToken: nextToken,
        ParentId: parentId,
      })
      const response = await organizationsClient.send(command)
      nextToken = response.NextToken

      children.push(...response.Accounts)
    } while (nextToken)
    return children
  }

  private async getListOrganizationsUnitFromAWS(
    organizationsClient: OrganizationsClient,
    parentId: string,
  ): Promise<Array<OrganizationalUnit>> {
    const units: Array<OrganizationalUnit> = []
    let nextToken: string | undefined = undefined
    do {
      const command = new ListOrganizationalUnitsForParentCommand({
        NextToken: nextToken,
        ParentId: parentId,
      })
      const response = await organizationsClient.send(command)

      nextToken = response.NextToken

      units.push(...response.OrganizationalUnits)
    } while (nextToken)
    return units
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
