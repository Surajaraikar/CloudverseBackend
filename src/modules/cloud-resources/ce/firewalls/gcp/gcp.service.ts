import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { google } from '@google-cloud/compute/build/protos/protos'
import { FirewallsClient } from '@google-cloud/compute'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import IFirewall = google.cloud.compute.v1.IFirewall
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpCeFirewallService
  implements CloudApiMethodsInterface<IFirewall>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<IFirewall[]> {
    try {
      const { credentials, cloudIdentity: project } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const firewallsClient = new FirewallsClient({
        credentials: decryptedCredentials as GcpCredentialsInterface,
        project,
      })

      const resultsAsync = await firewallsClient.list({ project })
      return resultsAsync[0]
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.GCP_FAIL_TO_SYNC_FIREWALL)
    }
  }
}
