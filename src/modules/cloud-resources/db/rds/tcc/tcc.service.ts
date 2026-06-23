import { BadRequestException, Injectable } from '@nestjs/common'
import { cynosdb } from 'tencentcloud-sdk-nodejs'

import { Integration } from '@prisma/client'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccRdsDbClusterInterface } from '@common/interfaces/tencent/tcc-rds-cluster.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const CynosdbClient = cynosdb.v20190107.Client

@Injectable()
export class TccRdsClusterService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccRdsDbClusterInterface>
{
  async fetchAll(
    integration: Integration,
  ): Promise<TccRdsDbClusterInterface[]> {
    const { id } = integration
    const rdsClusters: TccRdsDbClusterInterface[] = []
    const regions = TccUtils.getAllRegions()
    try {
      for (const region of regions) {
        const regionClusters = await this.fetchByRegion(
          integration,
          region,
          100,
        )
        rdsClusters.push(...regionClusters)
      }
      return rdsClusters
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.TENCENT_FAIL_TO_SYNC_RDS_CLUSTER} integrationId ${id}: ${e.message}`,
      )
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_RDS_CLUSTER,
      )
    }
  }

  private async fetchByRegion(
    integration: Integration,
    region: string,
    maxLimit = 100,
  ) {
    const { credentials, orgId } = integration
    const client = new CynosdbClient(
      await this.getBaseClientConfig(credentials as CipherData, region),
    )
    const clusters: TccRdsDbClusterInterface[] = []
    let nextOffset = 0
    let currentCount = 0
    let totalCount = 0
    do {
      try {
        // ! A maximum of 20 requests can be initiated per second for this API. See: https://www.tencentcloud.com/document/api/1098/40750?#1.-api-description
        const res = await client.DescribeClusters({
          Limit: maxLimit,
          Offset: nextOffset,
        })
        totalCount = res.TotalCount
        currentCount += res.ClusterSet.length
        nextOffset += maxLimit

        clusters.push(...res.ClusterSet)
      } catch (error) {
        // TODO: provide a better logging mechanism to capture the root causes
        this.logger.warn(
          `[${orgId}] Failed to sync region ID ${region}: ${error?.message}`,
        )
      }
    } while (currentCount < totalCount)
    return clusters
  }
}
