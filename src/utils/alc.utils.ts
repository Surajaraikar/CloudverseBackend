import * as $OpenApi from '@alicloud/openapi-client'
import { CRENDENTAIL_TYPE } from '../common/enums/alc/alc-credential.enum'
import { IAlcCredential } from '../common/interfaces/alc/alc-credentials.interface'
import * as $Util from '@alicloud/tea-util'
import Ecs20140526, * as $Ecs20140526 from '@alicloud/ecs20140526'
import Slb20140515, * as $Slb20140515 from '@alicloud/slb20140515'
import BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
import Sts20150401 from '@alicloud/sts20150401'
import Alb20200616, * as $Alb20200616 from '@alicloud/alb20200616'
import Cms20190101 from '@alicloud/cms20190101'
import Polardb20170801, * as $Polardb20170801 from '@alicloud/polardb20170801'
import Rds20140815, * as $Rds20140815 from '@alicloud/rds20140815'
import { Logger } from '@nestjs/common'

const logger = new Logger('AlcUtils')
export class AlcClientConfig extends $OpenApi.Config {
  constructor(config: IAlcCredential) {
    const {
      accessKeyId,
      accessKeySecret,
      type = CRENDENTAIL_TYPE.ACCESS_KEY,
      endpoint,
    } = config

    super({
      accessKeyId,
      accessKeySecret,
      type,
      endpoint,
    })
  }
}

export class AlcClient {
  private config: AlcClientConfig
  constructor(configParams: IAlcCredential) {
    this.config = new AlcClientConfig(configParams)
  }

  ESCInstance() {
    return new Ecs20140526(this.config)
  }

  SLBInstance() {
    return new Slb20140515(this.config)
  }

  BSSInstance() {
    return new BssOpenApi20171214(this.config)
  }

  STSInstance() {
    return new Sts20150401(this.config)
  }

  ALBInstance() {
    return new Alb20200616(this.config)
  }

  CMSInstance() {
    return new Cms20190101(this.config)
  }

  PolarInstance() {
    return new Polardb20170801(this.config)
  }

  RDSInstance() {
    return new Rds20140815(this.config)
  }
}

export class AlcRegionUtil {
  static async ECS(credentials: IAlcCredential) {
    const clientConfig = new AlcClientConfig(credentials)
    clientConfig.endpoint = `ecs-cn-hangzhou.aliyuncs.com`
    const client = new Ecs20140526(clientConfig)
    const describeRequest = new $Ecs20140526.DescribeRegionsRequest({})
    const runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
    const regions = await client.describeRegionsWithOptions(
      describeRequest,
      runtime,
    )
    return regions.body.regions.region
  }

  static async SLB(credentials: IAlcCredential) {
    const clientConfig = new AlcClientConfig(credentials)
    clientConfig.endpoint = `slb.aliyuncs.com`
    const client = new Slb20140515(clientConfig)
    const describeRequest = new $Slb20140515.DescribeRegionsRequest({})
    const runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
    const regions = await client.describeRegionsWithOptions(
      describeRequest,
      runtime,
    )
    return regions.body.regions.region
  }

  static async ALB(credentials: IAlcCredential) {
    const clientConfig = new AlcClientConfig(credentials)
    clientConfig.endpoint = `alb.cn-qingdao.aliyuncs.com`
    const client = new Alb20200616(clientConfig)
    const describeRequest = new $Alb20200616.DescribeRegionsRequest({})
    const runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
    const regions = await client.describeRegionsWithOptions(
      describeRequest,
      runtime,
    )
    return regions.body.regions
  }

  static async Polar(credentials: IAlcCredential) {
    const clientConfig = new AlcClientConfig(credentials)
    clientConfig.endpoint = `polardb.aliyuncs.com`
    const client = new Polardb20170801(clientConfig)
    const describeRequest = new $Polardb20170801.DescribeRegionsRequest({})
    const runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
    const regions = await client.describeRegionsWithOptions(
      describeRequest,
      runtime,
    )
    return regions.body.regions.region
  }

  static async RDS(credentials: IAlcCredential) {
    const clientConfig = new AlcClientConfig(credentials)
    clientConfig.endpoint = `rds.aliyuncs.com`
    const client = new Rds20140815(clientConfig)
    const describeRequest = new $Rds20140815.DescribeRegionsRequest({})
    const runtime = new $Util.RuntimeOptions({
      readTimeout: 60000,
    })
    const regions = await client.describeRegionsWithOptions(
      describeRequest,
      runtime,
    )
    return regions.body.regions.RDSRegion
  }

  static async Metrics(credentials: IAlcCredential) {
    return AlcRegionUtil.ECS(credentials)
  }
}

export const getIdentity = async (credentials) => {
  try {
    credentials.endpoint = 'sts.cn-qingdao.aliyuncs.com'
    const client = new AlcClient(credentials).STSInstance()
    const runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
    const data = await client.getCallerIdentityWithOptions(runtime)
    return data.body
  } catch (e) {
    logger.warn(e)
    return {}
  }
}
