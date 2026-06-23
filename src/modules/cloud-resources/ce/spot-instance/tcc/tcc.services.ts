import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import * as TencentCloud from 'tencentcloud-sdk-nodejs'

import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import TccUtils from '@utils/tcc.utils'
import { TccCeSpotInstanceInterface } from '@common/interfaces/tencent/tcc-ce-spot-instance.interface'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const CvmClient = TencentCloud.cvm.v20170312.Client

@Injectable()
export class TccCeSpotInstanceService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeSpotInstanceInterface>
{
  async fetchAll(
    integration: Integration,
  ): Promise<TccCeSpotInstanceInterface[]> {
    const { id } = integration
    const regions = TccUtils.getAllRegions()
    const spotInstances: Array<TccCeSpotInstanceInterface> = []
    try {
      for (const region of regions) {
        const instances = await this.fetchByRegion({ integration, region })
        spotInstances.push(...instances)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_SPOT_INSTANCE} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_SPOT_INSTANCE,
      )
    }

    return spotInstances
  }

  private async fetchByRegion({
    integration,
    region,
    maxLimit = 100, // Max value is 100. See https://www.tencentcloud.com/document/api/213/33258?#1.-api-description
  }: {
    integration: Integration
    region: string
    maxLimit?: number
  }) {
    const { credentials, orgId } = integration
    const client = new CvmClient(
      await this.getBaseClientConfig(credentials as CipherData, region),
    )
    const instances: TccCeSpotInstanceInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        // ! A maximum of 40 requests can be initiated per second for this API.
        // TODO: handle throttled api requests
        const res = await client.DescribeInstances({
          Limit: maxLimit,
          Offset: nextOffset,
          Filters: [
            {
              Name: 'instance-charge-type',
              Values: ['SPOTPAID'],
            },
          ],
        })
        totalCount = res.TotalCount
        currentCount += res.InstanceSet.length
        nextOffset += maxLimit
        instances.push(...res.InstanceSet)
      } catch (error) {
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return instances
  }
}
