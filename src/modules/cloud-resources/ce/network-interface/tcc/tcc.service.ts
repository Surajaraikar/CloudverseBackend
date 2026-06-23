import { Integration } from '@prisma/client'
import { vpc } from 'tencentcloud-sdk-nodejs'
import { BadRequestException, Injectable } from '@nestjs/common'
import { NetworkInterface } from 'tencentcloud-sdk-nodejs/tencentcloud/services/vpc/v20170312/vpc_models'

import TccUtils from '@utils/tcc.utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'

const VpcClient = vpc.v20170312.Client

@Injectable()
export class TccCeNetworkInterfaceService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<NetworkInterface>
{
  constructor(securityService: SecurityService) {
    super(securityService)
  }
  async fetchAll(integration: Integration): Promise<NetworkInterface[]> {
    try {
      const { credentials } = integration
      const regions = TccUtils.getAllRegions()
      const eNIs: NetworkInterface[] = []
      for (const region of regions) {
        const clientConfig = await this.getBaseClientConfig(
          credentials as CipherData,
          region,
        )
        const client = new VpcClient(clientConfig)
        const res = await client.DescribeNetworkInterfaces({})
        eNIs.push(...res.NetworkInterfaceSet)
      }
      return eNIs
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_NETWORK_INTERFACE,
      )
    }
  }
}
