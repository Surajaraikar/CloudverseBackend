import { BadRequestException, Injectable } from '@nestjs/common'
import * as TencentCloud from 'tencentcloud-sdk-nodejs'

import { Integration } from '@prisma/client'
import TccUtils from '@utils/tcc.utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccRdsCynosDbInstanceInterface } from '@common/interfaces/tencent/tcc-rds-cynosdb-instance.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const CynosdbClient = TencentCloud.cynosdb.v20190107.Client

@Injectable()
export class TccRdsInstanceService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccRdsCynosDbInstanceInterface>
{
  async fetchAll(
    integration: Integration,
  ): Promise<TccRdsCynosDbInstanceInterface[]> {
    const { id } = integration
    const cynosInstances: TccRdsCynosDbInstanceInterface[] = []
    const regions = TccUtils.getAllRegions()
    try {
      for (const region of regions) {
        const instances = await this.fetchByRegion({
          integration,
          region,
        })
        cynosInstances.push(...instances)
      }
      return cynosInstances
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_RDS_CYNOSDB_INSTANCE} integrationId [${id}]: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_RDS_CYNOSDB_INSTANCE,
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
    const client = new CynosdbClient(
      await this.getBaseClientConfig(credentials as CipherData, region),
    )
    const dbInstances: TccRdsCynosDbInstanceInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        // ! A maximum of 20 requests can be initiated per second for this API. See: https://www.tencentcloud.com/document/api/1098/40750?#1.-api-description
        const res = await client.DescribeInstances({
          Limit: maxLimit,
          Offset: nextOffset,
        })
        totalCount = res.TotalCount
        currentCount += res.InstanceSet.length
        nextOffset += maxLimit

        dbInstances.push(...res.InstanceSet)
      } catch (error) {
        // TODO: provide a better logging mechanism to capture the root causes
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return dbInstances
  }
}
