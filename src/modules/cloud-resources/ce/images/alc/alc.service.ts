import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import Ecs20140526, * as $Ecs20140526 from '@alicloud/ecs20140526'
import * as $Util from '@alicloud/tea-util'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcCeImageService
  implements
    CloudApiMethodsInterface<$Ecs20140526.DescribeImagesResponseBodyImagesImage>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeImageService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$Ecs20140526.DescribeImagesResponseBodyImagesImage[]> {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.ECS(
        decryptedCredentials as IAlcCredential,
      )
      for (const region of AlcRegion) {
        const regionId = region.regionId
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          let data = await this.getByRegion(
            decryptedCredentials as IAlcCredential,
            {
              endpoint: region.regionEndpoint,
              regionId: region.regionId,
            },
          )

          data = data.map((item) => {
            item.regionId = regionId
            return item
          })

          arrData = [...arrData, ...data]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(`[${orgId}] Total Current Image => ${arrData.length}`)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_IMAGE} ${id}: ${e.message}`,
      )
    }
    return arrData
  }

  async getByRegion(credentials: IAlcCredential, params: any) {
    const { regionId, endpoint } = params
    credentials.endpoint = endpoint
    const client = new AlcClient(credentials).ESCInstance()
    const describeRequest = new $Ecs20140526.DescribeImagesRequest({
      regionId,
      imageOwnerAlias: 'self',
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getImages(client, describeRequest, [])
  }

  async getImages(
    client: Ecs20140526,
    describeRequest: $Ecs20140526.DescribeImagesRequest,
    results: $Ecs20140526.DescribeImagesResponseBodyImages[],
  ): Promise<$Ecs20140526.DescribeImagesResponseBodyImages[]> {
    const data = await client.describeImagesWithOptions(
      describeRequest,
      this.runtime,
    )

    const images = data.body.images
    results = [...results, ...images.image]

    const { pageNumber, pageSize, totalCount } = data.body
    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getImages(client, describeRequest, results)
    }

    return results
  }
}
