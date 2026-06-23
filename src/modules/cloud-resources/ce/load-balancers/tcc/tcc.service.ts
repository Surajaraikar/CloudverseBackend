import { clb } from 'tencentcloud-sdk-nodejs'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccCeLoadBalancerInterface } from '@common/interfaces/tencent/tcc-ce-load-balancer.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const ClbClient = clb.v20180317.Client

@Injectable()
export class TccCeLoadBalancerService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeLoadBalancerInterface>
{
  async fetchAll(
    integration: Integration,
  ): Promise<TccCeLoadBalancerInterface[]> {
    try {
      const { credentials } = integration
      const regions = TccUtils.getAllRegions()
      const lbs: TccCeLoadBalancerInterface[] = []
      for (const region of regions) {
        const clientConfig = await this.getBaseClientConfig(
          credentials as CipherData,
          region,
        )
        const client = new ClbClient(clientConfig)
        const res = await client.DescribeLoadBalancers({})
        lbs.push(
          ...res.LoadBalancerSet.map((lb) => ({ ...lb, regionId: region })),
        )
      }
      return lbs
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_LOAD_BALANCER,
      )
    }
  }
}
