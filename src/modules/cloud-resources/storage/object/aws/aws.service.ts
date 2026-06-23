import isEmpty from 'lodash/isEmpty'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsRegions } from '@common/constants/region.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  Bucket,
  S3Client,
  ListBucketsCommand,
  GetBucketTaggingCommand,
  GetBucketLocationCommand,
} from '@aws-sdk/client-s3'
import { SecurityService } from '@modules/security/security.service'
import { CipherData } from '@common/types/cipher-credentials'

@Injectable()
export class AwsS3BucketService implements CloudApiMethodsInterface<Bucket> {
  private logger = new Logger(AwsS3BucketService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<Bucket[]> {
    const { id, orgId, credentials } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let S3Buckets = []
    try {
      S3Buckets = await this.getAwsS3BucketsByRegion(
        credentials as CipherData,
        AwsRegions[0],
      )

      this.logger.log(
        `[${orgId}] Total Current S3 Bucket => ${S3Buckets.length}`,
      )
    } catch (e) {
      throw new InternalServerErrorException(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_S3_BUCKET} integrationId ${id}: ${e.message}`,
      )
    }

    return S3Buckets
  }

  private async getAwsS3BucketsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Bucket[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new S3Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsS3Buckets(client, region)
  }

  private async getAwsS3Buckets(
    client: S3Client,
    region: string,
  ): Promise<Bucket[]> {
    const command = new ListBucketsCommand({})
    try {
      const { Buckets } = await client.send(command)
      let results = []
      for (const bucket of Buckets) {
        // Get bucket region
        const command = new GetBucketLocationCommand({
          Bucket: bucket.Name,
        })
        const response = await client.send(command)
        const bucketRegion = response.LocationConstraint

        const listTagCommand = new GetBucketTaggingCommand({
          Bucket: bucket.Name,
        })
        let setTag = false

        // If the bucket is in us-east-1, data.LocationConstraint will be undefined. In such cases, you can default to us-east-1.
        const currentRegion = !isEmpty(bucketRegion) ? bucketRegion : region
        try {
          const clientTag = new S3Client({
            region: currentRegion,
            credentials: client.config.credentials,
          })
          const rs = await clientTag.send(listTagCommand)

          const bucketWithTag = bucket as any
          bucketWithTag.Tags = rs?.TagSet || []
          bucketWithTag.region = currentRegion

          results = [...results, bucketWithTag]
          setTag = true
        } catch (error) {
          this.logger.warn('Get Aws S3 Bucket Tag failed ', error)
        }

        if (!setTag) {
          results = [...results, bucket]
        }
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
