import { Integration } from '@prisma/client'
import { cdb } from 'tencentcloud-sdk-nodejs'
import { BadRequestException, Injectable } from '@nestjs/common'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccDatabaseMysqlDbInstanceInterface } from '@common/interfaces/tencent/tcc-mysqldb-instance.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const CdbClient = cdb.v20170320.Client

@Injectable()
export class TccDatabaseMySqlDbService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccDatabaseMysqlDbInstanceInterface>
{
  async fetchAll(
    integration: Integration,
  ): Promise<TccDatabaseMysqlDbInstanceInterface[]> {
    const { id } = integration
    const regions = TccUtils.getAllRegions()
    const dbInstances: TccDatabaseMysqlDbInstanceInterface[] = []
    try {
      for (const region of regions) {
        const instances = await this.fetchByRegion({
          integration,
          region,
        })
        dbInstances.push(...instances)
      }
      return dbInstances
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_MYSQLDB} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_MYSQLDB,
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
    const client = new CdbClient(
      await this.getBaseClientConfig(credentials as CipherData, region),
    )
    const dbInstances: TccDatabaseMysqlDbInstanceInterface[] = []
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
        currentCount += res.Items.length
        nextOffset += maxLimit

        dbInstances.push(...res.Items)
      } catch (error) {
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return dbInstances
  }
}
