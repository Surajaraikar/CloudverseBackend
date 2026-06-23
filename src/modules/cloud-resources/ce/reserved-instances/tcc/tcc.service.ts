import { cvm } from 'tencentcloud-sdk-nodejs'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccCeReservedInstanceInterface } from '@common/interfaces/tencent/tcc-ce-reserved-instance.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'

const CvmClient = cvm.v20170312.Client

@Injectable()
export class TccCeReservedInstanceService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeReservedInstanceInterface>
{
  constructor(securityService: SecurityService) {
    super(securityService)
  }
  async fetchAll(
    integration: Integration,
  ): Promise<TccCeReservedInstanceInterface[]> {
    const { id } = integration
    const regions = TccUtils.getAllRegions()
    const rs: TccCeReservedInstanceInterface[] = []

    try {
      for (const region of regions) {
        const instances = await this.fetchByRegion({ integration, region })
        rs.push(...instances)
      }
      return rs
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_RESERVED_INSTANCE} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_RESERVED_INSTANCE,
      )
    }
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
    const instances: TccCeReservedInstanceInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        // ! A maximum of 40 requests can be initiated per second for this API.
        const res = await client.DescribeReservedInstances({
          Limit: maxLimit,
          Offset: nextOffset,
        })
        totalCount = res.TotalCount
        currentCount += res.ReservedInstancesSet.length
        nextOffset += maxLimit
        instances.push(...res.ReservedInstancesSet)
      } catch (error) {
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return instances
  }
}
