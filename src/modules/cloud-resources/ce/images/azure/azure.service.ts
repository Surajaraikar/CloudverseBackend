import { AzureUtils } from '../../../../../utils'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { Image, ComputeManagementClient } from '@azure/arm-compute'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureCeImageService implements CloudApiMethodsInterface<Image> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Image[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { subscriptionId, tenantId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const computeClient = new ComputeManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )
      return await (
        await computeClient.images.list().byPage().next()
      ).value
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_IMAGE)
    }
  }
}
