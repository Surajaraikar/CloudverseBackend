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
export class AlcCeNetworkInterfaceService
  implements
    CloudApiMethodsInterface<$Ecs20140526.DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeNetworkInterfaceService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<
    $Ecs20140526.DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet[]
  > {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as IAlcCredential
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.ECS(decryptedCredentials)
      for (const { regionId, regionEndpoint } of AlcRegion) {
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          let data = await this.getByRegion(credentials as CipherData, {
            endpoint: regionEndpoint,
            regionId,
          })
          data = data.map((item) => {
            item.regionId = regionId
            return item
          })

          arrData = [...arrData, ...data]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Network Interface => ${arrData.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_NETWORK_INTERFACE}${id}: ${e.message}`,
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
    const describeRequest = new $Ecs20140526.DescribeNetworkInterfacesRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getNetworkInterfaces(client, describeRequest, [])
  }

  async getNetworkInterfaces(
    client: Ecs20140526,
    describeRequest: $Ecs20140526.DescribeNetworkInterfacesRequest,
    results: $Ecs20140526.DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet[],
  ): Promise<
    $Ecs20140526.DescribeNetworkInterfacesResponseBodyNetworkInterfaceSetsNetworkInterfaceSet[]
  > {
    const data = await client.describeNetworkInterfacesWithOptions(
      describeRequest,
      this.runtime,
    )

    const { networkInterfaceSets, pageNumber, pageSize, totalCount } = data.body
    results = [...results, ...networkInterfaceSets.networkInterfaceSet]

    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getNetworkInterfaces(client, describeRequest, results)
    }

    return results
  }
}
