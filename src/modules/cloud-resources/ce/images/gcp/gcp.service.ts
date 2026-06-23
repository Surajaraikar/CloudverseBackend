import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ImagesClient } from '@google-cloud/compute'
import { google } from '@google-cloud/compute/build/protos/protos'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { GcpCredentialsInterface } from '@common/interfaces/gcp-credentials.interface'
import IImage = google.cloud.compute.v1.IImage
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpCeImageService implements CloudApiMethodsInterface<IImage> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<IImage[]> {
    try {
      const { credentials, cloudIdentity: project } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const imageClient = new ImagesClient({
        credentials: decryptedCredentials as unknown as GcpCredentialsInterface,
        project,
      })
      const resultsAsync = await imageClient.list({ project })
      return resultsAsync[0]
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.GCP_FAIL_TO_SYNC_IMAGE)
    }
  }
}
