import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import Slb20140515, * as $Slb20140515 from '@alicloud/slb20140515'
import * as $Util from '@alicloud/tea-util'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcCeLoadBalancerService
  implements
    CloudApiMethodsInterface<$Slb20140515.DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeLoadBalancerService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<
    $Slb20140515.DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer[]
  > {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.SLB(
        decryptedCredentials as IAlcCredential,
      )
      for (const region of AlcRegion) {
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
          `[${orgId}] Total Current Load Balancer => ${arrData.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_LOAD_BALANCER} ${id}: ${e.message}`,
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
    const client = new AlcClient(decryptedCredentials).SLBInstance()
    const describeRequest = new $Slb20140515.DescribeLoadBalancersRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getLoadBalancer(client, describeRequest, [])
  }

  async getLoadBalancer(
    client: Slb20140515,
    describeRequest: $Slb20140515.DescribeLoadBalancersRequest,
    results: $Slb20140515.DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer[],
  ): Promise<
    $Slb20140515.DescribeLoadBalancersResponseBodyLoadBalancersLoadBalancer[]
  > {
    const data = await client.describeLoadBalancersWithOptions(
      describeRequest,
      this.runtime,
    )

    const loadBalancers = data.body.loadBalancers
    results = [...results, ...loadBalancers.loadBalancer]

    const { pageNumber, pageSize, totalCount } = data.body
    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getLoadBalancer(client, describeRequest, results)
    }

    return results
  }
}
