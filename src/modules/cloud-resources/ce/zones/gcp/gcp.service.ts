import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import { Integration } from '@prisma/client'
import { ZonesClient } from '@google-cloud/compute'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import INetwork = google.cloud.compute.v1.INetwork
import IZone = google.cloud.compute.v1.IZone
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { Injectable } from '@nestjs/common'

@Injectable()
export class GcpCeZonesService implements CloudApiMethodsInterface<IZone> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<INetwork[]> {
    const { credentials, cloudIdentity: project } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const zonesClient = new ZonesClient({
      credentials: decryptedCredentials as GcpCredentialsInterface,
      project,
    })
    const resultsAsync = await zonesClient.list({ project })
    return resultsAsync[0]
  }
}
