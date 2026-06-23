import { Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { DisksClient } from '@google-cloud/compute'
import { google } from '@google-cloud/compute/build/protos/protos'
import IDisk = google.cloud.compute.v1.IDisk

import { GcpCredentialsInterface } from '@common/interfaces/gcp-credentials.interface'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import GcpTransformResultsAsyncToArray from '@common/transforms/gcp/cloud-response.transform'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpCeVolumeService implements CloudApiMethodsInterface<IDisk> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<google.cloud.compute.v1.IDisk[]> {
    const { credentials, cloudIdentity: project } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const disksClient = new DisksClient({
      credentials: decryptedCredentials as GcpCredentialsInterface,
      project,
    })
    const resultsAsync = await disksClient.aggregatedListAsync({ project })
    return await GcpTransformResultsAsyncToArray(resultsAsync, 'disks')
  }
}
