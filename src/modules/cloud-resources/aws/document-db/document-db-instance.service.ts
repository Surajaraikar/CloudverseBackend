import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { CloudProvider, Integration, JobStatus } from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import {
  DocDBClient,
  DescribeDBInstancesCommand,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-docdb'
import { SecurityService } from '@modules/security/security.service'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

@Injectable()
export class DocumentDbInstanceService implements CloudResourceInterface {
  private logger = new Logger(DocumentDbInstanceService.name)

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
        const items = await this.listItems(integration, jobInfoId)
        // Because API get all Instance RDS that includes DB_RDS_INSTANCE
        const itemDocDb = items.cloudData.filter((item: any) => {
          if (item.name.indexOf('docdb') > -1) {
            return true
          }

          return false
        })

        // Return the result to save to DB
        return {
          cloudData: itemDocDb,
          regions: items.regions,
          syncStatus: items.syncStatus,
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

  async listItems(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, orgId, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    const enableRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID with Document Db instance services => ${id} - ${name}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS
    try {
      for (const region of enableRegions) {
        const client = new DocDBClient({
          region,
          credentials: decryptedCredentials,
        })
        let maker
        do {
          const params = { MaxRecords: 100, Marker: maker }
          const command = new DescribeDBInstancesCommand(params)
          const response = await client.send(command)
          const { Marker, DBInstances } = response
          for (const item of DBInstances) {
            const cloudId = item.DBInstanceArn
            const tagCommand = new ListTagsForResourceCommand({
              ResourceName: cloudId,
            })
            const { TagList } = await client.send(tagCommand)
            const variant: any = item
            variant.tags = TagList
            variant.region = region

            cloudData.push({
              cloudId,
              name: item.DBInstanceIdentifier,
              jobInfoId,
              regionId: region,
              resourceState:
                item.DBInstanceStatus == 'available'
                  ? ResourceDataState.ACTIVE
                  : ResourceDataState.UNKNOWN,
              resourceCreatedTime: item.InstanceCreateTime
                ? new Date(item.InstanceCreateTime)
                : undefined,
              variant,
            })
          }
          maker = Marker
        } while (maker)
        listRegionSyncSuccess.push(region)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_DOCUMENT_DB_INSTANCE} ${id}: ${e.message}`,
      )
      errorMessages.push(e.message)
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync document db instance orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }
}
