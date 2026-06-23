import { Integration } from '@prisma/client'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { DescribeImagesCommand, EC2Client, Image } from '@aws-sdk/client-ec2'
import { ArrayUtils } from '@utils'
import { AwsRegions } from '@common/constants/region.constant'
import { GetImagesDto } from './dto/get-images.dto'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeImageService implements CloudApiMethodsInterface<Image> {
  private readonly logger = new Logger(AwsCeImageService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Image>> {
    const { id, orgId, credentials, cloudIdentity, name } = integration
    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudImages = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const images = await this.getAwsCeImagesByRegion(
            credentials as CipherData,
            region,
            cloudIdentity,
          )

          images.forEach((item: any) => {
            item.regionId = region
          })

          listRegionSyncSuccess.push(region)
          cloudImages = [...cloudImages, ...images]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Images => ${cloudImages.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_IMAGE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Image orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudImages,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeImagesByRegion(
    credentials: CipherData,
    region: string,
    cloudIdentity: string,
  ): Promise<Image[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new EC2Client({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsImages(client, [], cloudIdentity)
  }

  private async getAwsImages(
    client: EC2Client,
    results: Image[],
    cloudIdentity: string,
  ): Promise<Image[]> {
    const dto = new GetImagesDto([], [cloudIdentity], [])
    const command = new DescribeImagesCommand(dto.toAwsParams())
    try {
      const { Images } = await client.send(command)
      if (!ArrayUtils.isEmpty(Images)) {
        Images.forEach((networkInterface) => {
          results = [...results, networkInterface]
        })
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
