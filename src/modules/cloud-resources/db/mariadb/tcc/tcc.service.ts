import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { mariadb } from 'tencentcloud-sdk-nodejs'

import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccDatabaseMariaDbInstanceInterface } from '@common/interfaces/tencent/tcc-mariadb-instance.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const MariaDbClient = mariadb.v20170312.Client

@Injectable()
export class TccDatabaseMariaDBService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccDatabaseMariaDbInstanceInterface>
{
  async fetchAll(
    integration: Integration,
  ): Promise<TccDatabaseMariaDbInstanceInterface[]> {
    const { id } = integration
    const regions = TccUtils.getAllRegions()
    const dbInstances: TccDatabaseMariaDbInstanceInterface[] = []
    try {
      for (const region of regions) {
        const instances = await this.fetchByRegion({ integration, region })
        dbInstances.push(...instances)
      }
      return dbInstances
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_MARIADB} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_MARIADB,
      )
    }
  }

  private async fetchByRegion({
    integration,
    region,
    maxLimit = 100, // Max value is 100. See https://www.tencentcloud.com/document/api/237/16184?#2.-input-parameters
  }: {
    integration: Integration
    region: string
    maxLimit?: number
  }) {
    const { credentials, orgId } = integration
    const client = new MariaDbClient(
      await this.getBaseClientConfig(credentials as CipherData, region),
    )
    const dbInstances: TccDatabaseMariaDbInstanceInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        // ! A maximum of 20 requests can be initiated per second for this API. See: https://www.tencentcloud.com/document/api/237/16184?#1.-api-description
        const res = await client.DescribeDBInstances({
          Limit: maxLimit,
          Offset: nextOffset,
        })
        totalCount = res.TotalCount
        currentCount += res.Instances.length
        nextOffset += maxLimit

        dbInstances.push(...res.Instances)
      } catch (error) {
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return dbInstances
  }
}
