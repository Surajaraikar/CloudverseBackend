import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import { Integration } from '@prisma/client'
import { GlobalAddressesClient } from '@google-cloud/compute'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import IAddress = google.cloud.compute.v1.IAddress
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpCeGlobalAddressService
  implements CloudApiMethodsInterface<IAddress>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<IAddress[]> {
    try {
      const { credentials, cloudIdentity: project } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const globalAddressClient = new GlobalAddressesClient({
        credentials: decryptedCredentials as GcpCredentialsInterface,
        project,
      })
      const resultsAsync = await globalAddressClient.list({ project })
      return resultsAsync[0]
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.GCP_FAIL_TO_SYNC_GLOBAL_ADDRESS,
      )
    }
  }
}
