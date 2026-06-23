import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { Integration } from '@prisma/client'
import { Storage, GetBucketsRequest } from '@google-cloud/storage'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpObjectBucketService implements CloudApiMethodsInterface<File> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<File[]> {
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
      const arrData = await this.getObjectBuckets(client, request)
      return arrData
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.GCP_FAIL_TO_SYNC_OBJECT_STORAGE,
      )
    }
  }

  async getObjectBuckets(
    client: Storage,
    request: GetBucketsRequest,
    result: File[] = [],
  ): Promise<File[]> {
    const res = await client.getBuckets(request)
    const buckets = res[0]
    const arrData = []
    for (const bucket of buckets) {
      const [files] = await bucket.getFiles()
      for (const file of files) {
        const [, dataFile] = await file.get()
        arrData.push(dataFile)
      }
    }

    result = [...result, ...arrData]

    const { nextPageToken } = res[2]
    if (nextPageToken) {
      request.pageToken = nextPageToken
      return this.getObjectBuckets(client, request, result)
    }

    return result
  }
}
