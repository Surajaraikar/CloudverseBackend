import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import * as $Util from '@alicloud/tea-util'
import Alb20200616, * as $Alb20200616 from '@alicloud/alb20200616'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcCeLoadBalancerApplicationService
  implements
    CloudApiMethodsInterface<$Alb20200616.ListLoadBalancersResponseBodyLoadBalancers>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeLoadBalancerApplicationService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$Alb20200616.ListLoadBalancersResponseBodyLoadBalancers[]> {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.ALB(
        decryptedCredentials as IAlcCredential,
      )

      for (const region of AlcRegion) {
        const regionId = region.regionId
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          let data = await this.getByRegion(
            decryptedCredentials as IAlcCredential,
            {
              endpoint: region.regionEndpoint,
              regionId: region.regionId,
            },
          )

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
          `[${orgId}] Total Current Load Balancer Application => ${arrData.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_LOAD_BALANCER_APPLICATION} ${id}: ${e.message}`,
      )
    }
    return arrData
  }

  async getByRegion(credentials: IAlcCredential, params: any) {
    const { regionId, endpoint } = params
    credentials.endpoint = endpoint
    const client = new AlcClient(credentials).ALBInstance()
    const describeRequest = new $Alb20200616.ListLoadBalancersRequest({
      regionId,
    })
    return await this.getLoadBalancer(client, describeRequest, [])
  }

  async getLoadBalancer(
    client: Alb20200616,
    describeRequest: $Alb20200616.ListLoadBalancersRequest,
    results: $Alb20200616.ListLoadBalancersResponseBodyLoadBalancers[],
  ): Promise<$Alb20200616.ListLoadBalancersResponseBodyLoadBalancers[]> {
    const data = await client.listLoadBalancersWithOptions(
      describeRequest,
      this.runtime,
    )

    const loadBalancers = data.body.loadBalancers
    results = [...results, ...loadBalancers]

    const { nextToken } = data.body
    if (nextToken) {
      describeRequest.nextToken = nextToken
      return await this.getLoadBalancer(client, describeRequest, results)
    }

    return results
  }
}
