import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { cbs } from 'tencentcloud-sdk-nodejs'

import { ErrorMessage } from '@common/constants/error-message.constant'
import { TencentRegionsEnum } from '@common/enums/tencent-regions.enum'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { TccCeVolumeInterface } from '@common/interfaces/tencent/tcc-ce-volume.interface'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'

const CbsClient = cbs.v20170312.Client

@Injectable()
export class TccCeVolumeService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeVolumeInterface>
{
  constructor(securityService: SecurityService) {
    super(securityService)
  }
  async fetchAll(integration: Integration): Promise<TccCeVolumeInterface[]> {
    const { credentials } = integration
    const disks: TccCeVolumeInterface[] = []
    const regions = Object.values(TencentRegionsEnum)

    try {
      for (const region of regions) {
        const clientConfig = await this.getBaseClientConfig(
          credentials as CipherData,
          region,
        )
        const client = new CbsClient(clientConfig)
        const res = await client.DescribeDisks({})
        disks.push(...res.DiskSet)
      }

      return disks
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.TENCENT_FAIL_TO_SYNC_VOLUME)
    }
  }
}
