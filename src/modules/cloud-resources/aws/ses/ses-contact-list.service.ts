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
  ContactList,
  GetContactListCommand,
  GetContactListResponse,
  ListContactListsCommand,
  SESv2Client,
} from '@aws-sdk/client-sesv2'

@Injectable()
export class SESContactListService implements CloudResourceInterface {
  private logger = new Logger(SESContactListService.name)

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
        // List SES Contact List from AWS (raw data)
        const response = await this.listContactList(integration, jobInfoId)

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

  async listContactList(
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
      `Job ${jobInfoId} - Fetching SES Contact List with name ${name} and id ${id}`,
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
        const contactLists = await this.listContactListsFromAWS(sesV2Client)

        for (const contactList of contactLists) {
          const contactListDetail = await this.getContactListFromAWS(
            sesV2Client,
            contactList,
          )

          const arn = `arn:aws:ses:${region}:${cloudIdentity}:contact-list/${contactList.ContactListName}`

          contactListDetail['arn'] = arn
          contactListDetail['region'] = region

          cloudData.push({
            cloudId: arn,
            name: contactListDetail.ContactListName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: contactListDetail,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching SES Contact List with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching SES Contact List with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listContactListsFromAWS(
    sesV2Client: SESv2Client,
  ): Promise<Array<ContactList>> {
    const contactLists: Array<ContactList> = []
    let nextToken: string | undefined

    do {
      const params = {
        NextToken: nextToken,
      }

      const command = new ListContactListsCommand(params)
      const response = await sesV2Client.send(command)
      contactLists.push(...response.ContactLists)

      nextToken = response.NextToken
    } while (nextToken)
    return contactLists
  }

  private async getContactListFromAWS(
    sesV2Client: SESv2Client,
    contactList: ContactList,
  ): Promise<GetContactListResponse> {
    const params = {
      ContactListName: contactList.ContactListName,
    }

    const command = new GetContactListCommand(params)
    return await sesV2Client.send(command)
  }
}
