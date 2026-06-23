import { Injectable } from '@nestjs/common'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import { Integration } from '@prisma/client'
import { RegionsClient } from '@google-cloud/compute'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import IRegion = google.cloud.compute.v1.IRegion
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpCeRegionService implements CloudApiMethodsInterface<IRegion> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<IRegion[]> {
    const { credentials, cloudIdentity: project } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const regionsClient = new RegionsClient({
      credentials: decryptedCredentials as GcpCredentialsInterface,
      project,
    })
    const resultsAsync = await regionsClient.list({ project })
    return resultsAsync[0]
  }
}
