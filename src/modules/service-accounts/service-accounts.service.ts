import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { CloudProvider, IntegrationStatus } from '@prisma/client'
import { ErrorMessage } from '../../common/constants/error-message.constant'
import { IntegrationsService } from '../integrations/integrations.service'
import { CloudformUtils, DOUtils } from '../../utils'
import AzureUtils from '../../utils/azure.utils'
import { SyncFlowTypesEnum } from '../integrations/constants/sync-flow-types.enum'
import { google as googleapis } from 'googleapis'
import { Integration } from '../../@generated/prisma-nestjs-graphql/integration/integration.model'
import {PermissionType} from '@common/enums/permission-type.enum'

@Injectable()
export class ServiceAccountsService {
  constructor(private integrationService: IntegrationsService) {}

  private readonly SERVICE_NAME = ServiceAccountsService.name
  private readonly logger = new Logger(this.SERVICE_NAME)
  /**
   *
   * @param orgId The organization id
   * @param integrationId
   * @param stackName string || null
   * @returns an object containing serviceAccount if GCP provider or uri if AWS provider
   */
  async findOneAndTriggerDiscovery(
    orgId: number,
    integrationId: number,
    stackName: string | null,
    providerId?: CloudProvider,
    stackTemplateType: PermissionType = PermissionType.BASIC,
  ): Promise<any> {
    const findOneDto = {
      where: { id: { equals: integrationId } },
    }

    const integration: Integration | any = providerId
      ? {}
      : await this.integrationService.findOne(orgId, findOneDto)

    const { provider, name, userId, integrationMethod } = integration

    let result
    switch (providerId || provider) {
      case CloudProvider.GCP: {
        const cred = await new googleapis.auth.GoogleAuth().getCredentials()
        result = {
          email: cred.client_email,
        }
        break
      }
      case CloudProvider.AWS:
        result = {
          uri: CloudformUtils.getCloudfromUri(integrationId, name, {
            stackName,
            stackTemplateType,
          }),
        }
        break

      case CloudProvider.DO:
        result = {
          uri: await DOUtils.generateAuthorizationLink({
            orgId,
            id: integrationId,
          }),
        }
        break

      case CloudProvider.AZURE:
        result = {
          uri: await AzureUtils.generateAuthorizationLink({
            orgId,
            id: integrationId,
          }),
        }
        break

      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }

    const flowType = this.integrationService.checkSyncFlowType(
      integrationMethod,
      providerId || provider,
    )

    if (flowType == SyncFlowTypesEnum.WAIT_FOR_CALL_BACK) {
      await this.integrationService.update(orgId, userId, integrationId, {
        status: { set: IntegrationStatus.INITIALIZING },
        lastConnectionTriggeredAt: {
          set: new Date(),
        },
      })

      this.integrationService
        .triggerAutoDiscovery(orgId, userId, integrationId)
        .catch((err) => this.logger.error(err))
    }

    return result
  }
}
