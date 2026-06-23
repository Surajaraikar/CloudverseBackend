import * as $Util from '@alicloud/tea-util'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import Ecs20140526, * as $Ecs20140526 from '@alicloud/ecs20140526'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcCeSnapshotService
  implements
    CloudApiMethodsInterface<$Ecs20140526.DescribeSnapshotsResponseBodySnapshotsSnapshot>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeSnapshotService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$Ecs20140526.DescribeSnapshotsResponseBodySnapshotsSnapshot[]> {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as IAlcCredential
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.ECS(
        decryptedCredentials as IAlcCredential,
      )

      for (const { regionId, regionEndpoint } of AlcRegion) {
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          let data = await this.getByRegion(credentials as CipherData, {
            endpoint: regionEndpoint,
            regionId,
          })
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
        this.logger.log(
          `[${orgId}] Total Current Snapshot => ${arrData.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_SNAPSHOT}${id}: ${e.message}`,
      )
    }

    return arrData
  }

  async getByRegion(credentials: CipherData, params: any) {
    const { regionId, endpoint } = params
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    decryptedCredentials.endpoint = endpoint
    const client = new AlcClient(decryptedCredentials).ESCInstance()
    const describeRequest = new $Ecs20140526.DescribeImagesRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getSnapshots(client, describeRequest, [])
  }

  async getSnapshots(
    client: Ecs20140526,
    describeRequest: $Ecs20140526.DescribeSnapshotsRequest,
    results: $Ecs20140526.DescribeSnapshotsResponseBodySnapshotsSnapshot[],
  ): Promise<$Ecs20140526.DescribeSnapshotsResponseBodySnapshotsSnapshot[]> {
    const data = await client.describeSnapshotsWithOptions(
      describeRequest,
      this.runtime,
    )

    const { snapshots, pageNumber, pageSize, totalCount } = data.body
    results = [...results, ...snapshots.snapshot]

    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getSnapshots(client, describeRequest, results)
    }

    return results
  }
}
