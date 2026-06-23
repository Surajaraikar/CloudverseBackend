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
  GlueClient,
  ListSchemasCommand,
  ListRegistriesCommand,
  SchemaListItem,
  RegistryListItem,
  GetSchemaCommand,
} from '@aws-sdk/client-glue'

@Injectable()
export class GlueSchemaService implements CloudResourceInterface {
  private logger = new Logger(GlueSchemaService.name)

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
        // List Stack from AWS (raw data)
        const response = await this.getListDataResources(integration, jobInfoId)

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

  async getListDataResources(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Glue Schema with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    for (const region of enabledRegions) {
      try {
        const awsClient = new GlueClient({
          region,
          credentials: decryptedCredentials,
        })

        const registries = await this.getListRegistriesFromAWS(awsClient)

        for (const registry of registries) {
          const schemas = await this.getListSchemaFromAWS(awsClient, registry)

          for (const schema of schemas) {
            const schemaDetail = await this.getShemaDetailFromAWS(
              awsClient,
              schema,
            )

            schemaDetail['region'] = region
            schemaDetail['arn'] = schemaDetail.SchemaArn
            schemaDetail['Tags'] =
              await this.clientAccountService.listTagsByArn(
                integration,
                schemaDetail.SchemaArn,
                region,
              )

            cloudData.push({
              cloudId: schema.SchemaArn,
              name: schema.SchemaName,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: schemaDetail,
            })
          }

          listRegionSyncSuccess.push(region)
        }
      } catch (error) {
        if (error === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.warn(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching Glue Schema with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching Glue Schema with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
        )
        errorMessages.push(error.message)
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching Glue Schema with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getShemaDetailFromAWS(
    client: GlueClient,
    schema: SchemaListItem,
  ) {
    const command = new GetSchemaCommand({
      SchemaId: {
        SchemaArn: schema.SchemaArn,
      },
    })
    const response = await client.send(command)
    return response
  }

  private async getListSchemaFromAWS(
    client: GlueClient,
    registryItem: RegistryListItem,
  ): Promise<Array<SchemaListItem>> {
    const schemas: Array<SchemaListItem> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListSchemasCommand({
        NextToken: nextToken,
        RegistryId: {
          RegistryArn: registryItem.RegistryArn,
        },
      })

      const response = await client.send(command)

      nextToken = response.NextToken

      schemas.push(...response.Schemas)
    } while (nextToken)

    return schemas
  }

  private async getListRegistriesFromAWS(
    client: GlueClient,
  ): Promise<Array<RegistryListItem>> {
    const registries: Array<RegistryListItem> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListRegistriesCommand({ NextToken: nextToken })
      const response = await client.send(command)

      nextToken = response.NextToken

      registries.push(...response.Registries)
    } while (nextToken)
    return registries
  }
}
