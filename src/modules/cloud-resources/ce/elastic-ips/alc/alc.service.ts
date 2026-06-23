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
export class AlcCeElasticIpService
  implements
    CloudApiMethodsInterface<$Ecs20140526.DescribeEipAddressesResponseBodyEipAddressesEipAddress>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeElasticIpService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<
    $Ecs20140526.DescribeEipAddressesResponseBodyEipAddressesEipAddress[]
  > {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    let cloudElasticIps = []
    try {
      const AlcRegion = await AlcRegionUtil.ECS(
        decryptedCredentials as IAlcCredential,
      )
      for (const region of AlcRegion) {
        const regionId = region.regionId
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          const elasticIps = await this.getByRegion(credentials as CipherData, {
            endpoint: region.regionEndpoint,
            regionId: region.regionId,
          })
          cloudElasticIps = [...cloudElasticIps, ...elasticIps]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Elastic Ip => ${cloudElasticIps.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_INTEGRATION_ID} ${id}: ${e.message}`,
      )
    }
    return cloudElasticIps
  }

  async getByRegion(credentials: CipherData, params: any) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as IAlcCredential
    const { regionId, endpoint } = params
    decryptedCredentials.endpoint = endpoint
    const client = new AlcClient(decryptedCredentials).ESCInstance()
    const describeRequest = new $Ecs20140526.DescribeEipAddressesRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })

    return await this.getEipAddress(client, describeRequest, [])
  }

  async getEipAddress(
    client: Ecs20140526,
    describeRequest: $Ecs20140526.DescribeEipAddressesRequest,
    results: $Ecs20140526.DescribeEipAddressesResponseBodyEipAddressesEipAddress[],
  ): Promise<
    $Ecs20140526.DescribeEipAddressesResponseBodyEipAddressesEipAddress[]
  > {
    const data = await client.describeEipAddressesWithOptions(
      describeRequest,
      this.runtime,
    )

    const eips = data.body.eipAddresses
    results = [...results, ...eips.eipAddress]
    const { pageNumber, pageSize, totalCount } = data.body
    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getEipAddress(client, describeRequest, results)
    }

    return results
  }
}
