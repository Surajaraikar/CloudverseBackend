import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Storage, GetBucketsRequest, Bucket } from '@google-cloud/storage'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import { GcpCredentialsInterface } from '@common/interfaces/gcp-credentials.interface'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpObjectStorageService
  implements CloudApiMethodsInterface<Bucket>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<Bucket[]> {
    try {
      const { cloudIdentity: projectId } = integration
      const variant = integration.variant as unknown as GcpConfigsInterface
      const decryptedCredentials = (await this.securityService.decrypt(
        integration.credentials as CipherData,
      )) as GcpCredentialsInterface
      const client = new Storage({
        credentials: decryptedCredentials,
        projectId: projectId || variant.billingProjectId,
      })

      const request = {
        maxResults: 200,
      }
      const arrData = await this.getBuckets(client, request)
      return arrData
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.GCP_FAIL_TO_SYNC_BUCKET)
    }
  }

  async getBuckets(
    client: Storage,
    request: GetBucketsRequest,
    result: Bucket[] = [],
  ): Promise<Bucket[]> {
    const res = await client.getBuckets(request)
    const buckets = res[0]
    const arrData = []
    for (const bucket of buckets) {
      const [, data] = await bucket.get()
      arrData.push(data)
    }

    result = [...result, ...arrData]

    const { nextPageToken } = res[2]
    if (nextPageToken) {
      request.pageToken = nextPageToken
      return this.getBuckets(client, request, result)
    }

    return result
  }
}
