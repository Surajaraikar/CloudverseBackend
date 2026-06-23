import { Integration } from '@prisma/client'
import { cvm } from 'tencentcloud-sdk-nodejs'
import { BadRequestException, Injectable } from '@nestjs/common'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccCeImageInterface } from '@common/interfaces/tencent/tcc-ce-image.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const CvmClient = cvm.v20170312.Client

@Injectable()
export class TccCeImageService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeImageInterface>
{
  async fetchAll(integration: Integration): Promise<TccCeImageInterface[]> {
    const { id } = integration
    const regions = TccUtils.getAllRegions()
    const instances: Array<TccCeImageInterface> = []
    try {
      for (const region of regions) {
        const images = await this.fetchByRegion({ integration, region })
        instances.push(...images)
      }
      return instances
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_IMAGE} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(e, ErrorMessage.TENCENT_FAIL_TO_SYNC_IMAGE)
    }
  }

  private async fetchByRegion({
    integration,
    region,
    maxLimit = 100, // Max value is 100. See https://www.tencentcloud.com/document/api/213/33272?#1.-api-description
  }: {
    integration: Integration
    region: string
    maxLimit?: number
  }) {
    const { credentials, orgId } = integration
    const client = new CvmClient(
      await this.getBaseClientConfig(credentials as CipherData, region),
    )
    const images: TccCeImageInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        const res = await client.DescribeImages({
          Filters: [{ Name: 'image-type', Values: ['PRIVATE_IMAGE'] }],
          Limit: maxLimit,
          Offset: nextOffset,
        })
        totalCount = res.TotalCount
        currentCount += res.ImageSet.length
        nextOffset += maxLimit
        const mappedWithRegion = res.ImageSet.map((x) => ({
          ...x,
          regionId: region,
        }))
        images.push(...mappedWithRegion)
      } catch (error) {
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return images
  }
}
