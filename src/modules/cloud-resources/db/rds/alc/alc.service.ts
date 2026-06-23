import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import Polardb20170801, * as $Polardb20170801 from '@alicloud/polardb20170801'
import * as $Util from '@alicloud/tea-util'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcRdsClusterService
  implements
    CloudApiMethodsInterface<$Polardb20170801.DescribeDBClustersResponseBodyItemsDBCluster>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcRdsClusterService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$Polardb20170801.DescribeDBClustersResponseBodyItemsDBCluster[]> {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.Polar(
        decryptedCredentials as IAlcCredential,
      )
      for (const region of AlcRegion) {
        const regionId = region.regionId
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          const data = await this.getByRegion(credentials as CipherData, {
            endpoint: 'polardb.aliyuncs.com',
            regionId: region.regionId,
          })
          arrData = [...arrData, ...data]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Cluster DB => ${arrData.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_POLAR_CLUSTER} ${id}: ${e.message}`,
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
    const client = new AlcClient(decryptedCredentials).PolarInstance()
    const describeRequest = new $Polardb20170801.DescribeDBClustersRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getClusters(client, describeRequest, [])
  }

  async getClusters(
    client: Polardb20170801,
    describeRequest: $Polardb20170801.DescribeDBClustersRequest,
    results: $Polardb20170801.DescribeDBClustersResponseBodyItemsDBCluster[],
  ): Promise<$Polardb20170801.DescribeDBClustersResponseBodyItemsDBCluster[]> {
    const data = await client.describeDBClustersWithOptions(
      describeRequest,
      this.runtime,
    )

    const cluster = data.body.items.DBCluster
    results = [...results, ...cluster]

    const {
      pageNumber,
      pageRecordCount: pageSize,
      totalRecordCount: totalCount,
    } = data.body
    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getClusters(client, describeRequest, results)
    }

    return results
  }
}
