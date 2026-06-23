import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import * as TencentCloud from 'tencentcloud-sdk-nodejs'

import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccCeInstanceInterface } from '@common/interfaces/tencent/tcc-ce-instance.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const CvmClient = TencentCloud.cvm.v20170312.Client

@Injectable()
export class TccCeInstanceService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeInstanceInterface>
{
  async fetchAll(integration: Integration): Promise<TccCeInstanceInterface[]> {
    const { id } = integration
    const regions = TccUtils.getAllRegions()
    const instances: Array<TccCeInstanceInterface> = []
    try {
      for (const region of regions) {
        const result = await this.fetchByRegion({ integration, region })
        instances.push(...result)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_INSTANCE} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_INSTANCE,
      )
    }
    return instances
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
    const instances: TccCeInstanceInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        const res = await client.DescribeInstances({
          Filters: [
            {
              Name: 'instance-charge-type',
              Values: ['POSTPAID_BY_HOUR', 'CDHPAID'],
            },
          ],
          Limit: maxLimit,
          Offset: nextOffset,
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
