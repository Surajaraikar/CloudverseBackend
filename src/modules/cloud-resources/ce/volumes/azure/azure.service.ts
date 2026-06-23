import { AzureUtils } from '../../../../../utils'
import { Disk, ComputeManagementClient } from '@azure/arm-compute'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { Injectable } from '@nestjs/common'

@Injectable()
export class AzureCeVolumeService implements CloudApiMethodsInterface<Disk> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Disk[]> {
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
      await computeClient.disks.list().byPage().next()
    ).value
  }
}
