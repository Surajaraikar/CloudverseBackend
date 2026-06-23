import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { Injectable, Logger } from '@nestjs/common'
import { SecurityService } from '@modules/security/security.service'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import {
  CloudProvider,
  Integration,
  JobStatus,
  ResourceDataState as PrismaResourceDataState,
} from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import {
  GetIdentityDkimAttributesCommand,
  GetIdentityVerificationAttributesCommand,
  ListIdentitiesCommand,
  ListIdentityPoliciesCommand,
  SESClient,
} from '@aws-sdk/client-ses'

@Injectable()
export class SESIdentityService implements CloudResourceInterface {
  private logger = new Logger(SESIdentityService.name)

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
        // List SES Identity from AWS (raw data)
        const response = await this.listIdentities(integration, jobInfoId)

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

  async listIdentities(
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
      `Job ${jobInfoId} - Fetching SES Identity with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    for (const region of enabledRegions) {
      try {
        const sesClient = new SESClient({
          region,
          credentials: decryptedCredentials,
        })
        const sesIdentities = await this.listIdentitiesFromAWS(sesClient)

        for (const sesIdentity of sesIdentities) {
          const identity = {}
          identity['IdentityName'] = sesIdentity
          identity['region'] = region

          const arn = `arn:aws:ses:${region}:${cloudIdentity}:identity/${sesIdentity}`
          identity['IdentityArn'] = arn

          identity['DkimAttributes'] =
            await this.getIdentityDkimAttributesFromAWS(sesClient, sesIdentity)

          identity['VerificationAttributes'] =
            await this.getIdentityVerificationAttributesFromAWS(
              sesClient,
              sesIdentity,
            )

          identity['PolicyNames'] = await this.listIdentityPoliciesFromAWS(
            sesClient,
            sesIdentity,
          )

          // Discover Tags with arn
          identity['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            arn,
            region,
          )

          cloudData.push({
            cloudId: arn,
            name: sesIdentity,
            resourceState: PrismaResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: identity,
          })
        }
        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching SES Identity with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching SES Identity with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listIdentitiesFromAWS(
    sesClient: SESClient,
  ): Promise<Array<string>> {
    let identities: Array<string> = []
    let nextToken: string | undefined

    do {
      const params = {
        // IdentityType: 'EmailAddress', // can be "Domain" or "EmailAddress"
        NextToken: nextToken,
      }

      const command = new ListIdentitiesCommand(params)
      const response = await sesClient.send(command)

      identities = [...identities, ...response.Identities]
      nextToken = response.NextToken
    } while (nextToken)

    return identities
  }

  private async listIdentityPoliciesFromAWS(
    sesClient: SESClient,
    identity: string,
  ): Promise<Array<string>> {
    const params = {
      Identity: identity,
      PolicyNames: [],
    }

    const command = new ListIdentityPoliciesCommand(params)
    const response = await sesClient.send(command)

    return response.PolicyNames
  }

  private async getIdentityDkimAttributesFromAWS(
    sesClient: SESClient,
    identity: string,
  ): Promise<any> {
    const params = {
      Identities: [identity],
    }

    const command = new GetIdentityDkimAttributesCommand(params)
    const response = await sesClient.send(command)

    return response.DkimAttributes
  }

  private async getIdentityVerificationAttributesFromAWS(
    sesClient: SESClient,
    identity: string,
  ): Promise<any> {
    const input = {
      Identities: [
        // IdentityList // required
        identity,
      ],
    }
    const command = new GetIdentityVerificationAttributesCommand(input)
    const response = await sesClient.send(command)
    return response.VerificationAttributes
  }
}
