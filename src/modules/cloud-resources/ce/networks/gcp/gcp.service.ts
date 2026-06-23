import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import { Integration } from '@prisma/client'
import { NetworksClient } from '@google-cloud/compute'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import INetwork = google.cloud.compute.v1.INetwork
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { Injectable } from '@nestjs/common'

@Injectable()
export class GcpCeNetworkService implements CloudApiMethodsInterface<INetwork> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<INetwork[]> {
    const { credentials, cloudIdentity: project } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const networksClient = new NetworksClient({
      credentials: decryptedCredentials as GcpCredentialsInterface,
      project,
    })
    const resultsAsync = await networksClient.list({ project })
    return resultsAsync[0]
  }
}
