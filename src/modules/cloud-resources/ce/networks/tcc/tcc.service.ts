import { vpc } from 'tencentcloud-sdk-nodejs'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { TccCeNetworkInterface } from '@common/interfaces/tencent/tcc-ce-vpc.interface'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'

const VpcClient = vpc.v20170312.Client

@Injectable()
export class TccCeNetworkService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeNetworkInterface>
{
  async fetchAll(integration: Integration): Promise<TccCeNetworkInterface[]> {
    try {
      const { credentials } = integration
      const vpcs: TccCeNetworkInterface[] = []
      const regions = TccUtils.getAllRegions()
      for (const region of regions) {
        const clientConfig = this.getBaseClientConfig(
          credentials as CipherData,
          region,
        )
        const client = new VpcClient(await clientConfig)
        const res = await client.DescribeVpcs({})

        vpcs.push(...res.VpcSet.map((x) => ({ ...x, regionId: region })))
      }
      return vpcs
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_NETWORK,
      )
    }
  }
}
