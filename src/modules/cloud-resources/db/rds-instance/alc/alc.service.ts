import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import * as $Util from '@alicloud/tea-util'
import Rds20140815, * as $Rds20140815 from '@alicloud/rds20140815'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcRdsInstanceService
  implements
    CloudApiMethodsInterface<$Rds20140815.DescribeDBInstanceAttributeResponseBodyItemsDBInstanceAttribute>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcRdsInstanceService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<
    $Rds20140815.DescribeDBInstanceAttributeResponseBodyItemsDBInstanceAttribute[]
  > {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    let arrAttr = []
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.RDS(
        decryptedCredentials as IAlcCredential,
      )
      const listRegion: {
        [key: string]: $Rds20140815.DescribeRegionsResponseBodyRegionsRDSRegion
      } = {}
      AlcRegion.forEach((item) => {
        if (!listRegion[item.regionId]) {
          listRegion[item.regionId] = item
        }
      })
      for (const region of Object.values(listRegion)) {
        const regionId = region.regionId
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          const data = await this.getByRegion(credentials as CipherData, {
            endpoint: region.regionEndpoint,
            regionId: region.regionId,
          })

          arrData = [...arrData, ...data]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Instance DB => ${arrData.length}`,
        )
      }
      if (arrData.length) {
        const client = await this.getClient(credentials as CipherData)
        for (const item of arrData) {
          const instanceId = item.DBInstanceId
          try {
            const describeRequest = new $Rds20140815.DescribeDBInstancesRequest(
              {
                DBInstanceId: item.DBInstanceId,
              },
            )
            const attributes = await this.getInstanceDBAttributes(
              client,
              describeRequest,
            )
            arrAttr = [...arrAttr, ...attributes]
          } catch (e) {
            this.logger.error(
              `[${orgId}] Failed to sync DB Instance ID ${instanceId}: ${e.message}`,
            )
          }
        }
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_DB_INSTANCE} ${id}: ${e.message}`,
      )
    }

    return arrAttr
  }

  async getClient(credentials: CipherData) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as IAlcCredential
    decryptedCredentials.endpoint = 'rds.aliyuncs.com'
    return new AlcClient(decryptedCredentials).RDSInstance()
  }

  async getByRegion(credentials: CipherData, params: any) {
    const { regionId, endpoint } = params
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as IAlcCredential
    decryptedCredentials.endpoint = endpoint
    const client = new AlcClient(decryptedCredentials).RDSInstance()
    const describeRequest = new $Rds20140815.DescribeDBInstancesRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getInstanceDB(client, describeRequest, [])
  }

  async getInstanceDB(
    client: Rds20140815,
    describeRequest: $Rds20140815.DescribeDBInstancesRequest,
    results: $Rds20140815.DescribeDBInstancesResponseBodyItemsDBInstance[],
  ): Promise<$Rds20140815.DescribeDBInstancesResponseBodyItemsDBInstance[]> {
    const data = await client.describeDBInstancesWithOptions(
      describeRequest,
      this.runtime,
    )

    const instanceDB = data.body.items.DBInstance
    results = [...results, ...instanceDB]

    const {
      pageNumber,
      pageRecordCount: pageSize,
      totalRecordCount: totalCount,
    } = data.body
    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getInstanceDB(client, describeRequest, results)
    }

    return results
  }

  async getInstanceDBAttributes(
    client: Rds20140815,
    describeRequest: $Rds20140815.DescribeDBInstanceAttributeRequest,
  ): Promise<
    $Rds20140815.DescribeDBInstanceAttributeResponseBodyItemsDBInstanceAttribute[]
  > {
    const data = await client.describeDBInstanceAttributeWithOptions(
      describeRequest,
      this.runtime,
    )

    const attributes = data.body.items.DBInstanceAttribute
    return attributes
  }
}
