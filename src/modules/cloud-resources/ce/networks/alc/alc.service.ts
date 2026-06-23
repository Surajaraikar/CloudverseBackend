import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import Ecs20140526, * as $Ecs20140526 from '@alicloud/ecs20140526'
import * as $Util from '@alicloud/tea-util'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcCeNetworkService
  implements
    CloudApiMethodsInterface<$Ecs20140526.DescribeVpcsResponseBodyVpcsVpc>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeNetworkService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$Ecs20140526.DescribeVpcsResponseBodyVpcsVpc[]> {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.ECS(
        decryptedCredentials as IAlcCredential,
      )
      for (const { regionId, regionEndpoint } of AlcRegion) {
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          const data = await this.getByRegion(credentials as CipherData, {
            endpoint: regionEndpoint,
            regionId,
          })

          arrData = [...arrData, ...data]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(`[${orgId}] Total Current VPC => ${arrData.length}`)
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_NETWORK}${id}: ${e.message}`,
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
    const client = new AlcClient(decryptedCredentials).ESCInstance()
    const describeRequest = new $Ecs20140526.DescribeVpcsRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getVPCs(client, describeRequest, [])
  }

  async getVPCs(
    client: Ecs20140526,
    describeRequest: $Ecs20140526.DescribeVpcsRequest,
    results: $Ecs20140526.DescribeVpcsResponseBodyVpcsVpc[],
  ): Promise<$Ecs20140526.DescribeVpcsResponseBodyVpcsVpc[]> {
    const data = await client.describeVpcsWithOptions(
      describeRequest,
      this.runtime,
    )

    const { vpcs, pageSize, pageNumber, totalCount } = data.body
    results = [...results, ...vpcs.vpc]

    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getVPCs(client, describeRequest, results)
    }

    return results
  }
}
