import { BadRequestException, Injectable } from '@nestjs/common'
import { vpc } from 'tencentcloud-sdk-nodejs'

import { Integration } from '@prisma/client'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccCeElasticIpInterface } from '@common/interfaces/tencent/tcc-ce-elastic-ip.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const VpcClient = vpc.v20170312.Client

@Injectable()
export class TccCeElasticIpsService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeElasticIpInterface>
{
  async fetchAll(integration: Integration): Promise<TccCeElasticIpInterface[]> {
    const { id } = integration
    const regions = TccUtils.getAllRegions()
    const eips: TccCeElasticIpInterface[] = []
    try {
      for (const region of regions) {
        const data = await this.fetchByRegion({ integration, region })
        eips.push(...data)
      }
      return eips
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_ELASTICIP} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_ELASTICIP,
      )
    }
  }
  private async fetchByRegion({
    integration,
    region,
    maxLimit = 100,
  }: {
    integration: Integration
    region: string
    maxLimit?: number
  }) {
    const { credentials, orgId } = integration
    const client = new VpcClient(
      await this.getBaseClientConfig(credentials as CipherData, region),
    )
    const eips: TccCeElasticIpInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        const res = await client.DescribeAddresses({
          Limit: maxLimit,
          Offset: nextOffset,
        })
        totalCount = res.TotalCount
        currentCount += res.AddressSet.length
        nextOffset += maxLimit
        const mappedWithRegion = res.AddressSet.map((x) => ({
          ...x,
          regionId: region,
        }))
        eips.push(...mappedWithRegion)
      } catch (error) {
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return eips
  }
}
