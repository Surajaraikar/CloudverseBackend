import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClientConfig } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import * as $Util from '@alicloud/tea-util'
import OpenApi, * as $OpenApi from '@alicloud/openapi-client'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcCeLoadBalancerNetworkService
  implements CloudApiMethodsInterface<any>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeLoadBalancerNetworkService.name)
  private paramsRequest: any
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 60000,
    })

    const optionParam = {
      action: 'ListLoadBalancers',
      version: '2022-04-30',
      protocol: 'HTTPS',
      pathname: '/',
      method: 'POST',
      authType: 'AK',
      style: 'RPC',
      reqBodyType: 'formData',
      bodyType: 'json',
    }
    this.paramsRequest = new $OpenApi.Params(optionParam)
  }

  async fetchAll(integration: Integration): Promise<any[]> {
    const { orgId, id, credentials } = integration

    let arrData = []
    try {
      const AlcRegion = await this.getListRegion(credentials as CipherData)
      for (const region of AlcRegion) {
        const regionId = region.RegionId
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          const data = await this.getByRegion(credentials as CipherData, {
            endpoint: region.RegionEndpoint,
            regionId: region.RegionId,
          })

          arrData = [...arrData, ...data]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Load Balancer Network => ${arrData.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_LOAD_BALANCER_NETWORK} ${id}: ${e.message}`,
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

    const config = new AlcClientConfig(decryptedCredentials)
    const client = new OpenApi(config)

    const query = {
      RegionId: regionId,
    }
    const describeRequest = new $OpenApi.OpenApiRequest({
      query,
    })

    return this.getLoadBalancer(client, describeRequest, [])
  }

  async getLoadBalancer(
    client: any,
    describeRequest: any,
    results: any[],
  ): Promise<any[]> {
    const data = await client.callApi(
      this.paramsRequest,
      describeRequest,
      this.runtime,
    )

    const loadBalancers = data.body.LoadBalancers
    results = [...results, ...loadBalancers]
    const { NextToken } = data.body
    if (NextToken) {
      describeRequest.nextToken = NextToken
      return await this.getLoadBalancer(client, describeRequest, results)
    }

    return results
  }

  async getListRegion(credentials: CipherData) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    const endpoint = 'nlb.ap-southeast-1.aliyuncs.com'
    const regionId = 'ap-southeast-1'
    decryptedCredentials.endpoint = endpoint
    const config = new AlcClientConfig(decryptedCredentials)
    const client = new OpenApi(config)

    const optionParam = {
      action: 'DescribeRegions',
      version: '2022-04-30',
      protocol: 'HTTPS',
      pathname: '/',
      method: 'POST',
      authType: 'AK',
      style: 'RPC',
      reqBodyType: 'formData',
      bodyType: 'json',
    }
    const paramsRequest = new $OpenApi.Params(optionParam)

    const query = {
      RegionId: regionId,
    }
    const describeRequest = new $OpenApi.OpenApiRequest({
      query,
    })

    const data = await client.callApi(
      paramsRequest,
      describeRequest,
      this.runtime,
    )
    return data.body.Regions
  }
}
