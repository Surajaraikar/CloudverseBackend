import { vpc } from 'tencentcloud-sdk-nodejs'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'

import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { TccCeSecurityGroupInterface } from '@common/interfaces/tencent/tcc-ce-security-group.interface'
import TccUtils from '@utils/tcc.utils'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { SecurityService } from '../../../../security/security.service'

const VpcClient = vpc.v20170312.Client

@Injectable()
export class TccCeSecurityGroupService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<TccCeSecurityGroupInterface>
{
  constructor(securityService: SecurityService) {
    super(securityService)
  }
  async fetchAll(
    integration: Integration,
  ): Promise<TccCeSecurityGroupInterface[]> {
    try {
      const { credentials } = integration
      const regions = TccUtils.getAllRegions()
      const securityGroups: TccCeSecurityGroupInterface[] = []
      for (const region of regions) {
        const client = new VpcClient(
          await this.getBaseClientConfig(credentials as CipherData, region),
        )
        const { SecurityGroupSet } = await client.DescribeSecurityGroups({})
        const securityGroupWithPolicies = await Promise.all(
          SecurityGroupSet.map(async (sg) => {
            const sgp = await client.DescribeSecurityGroupPolicies({
              SecurityGroupId: sg.SecurityGroupId,
            })
            return {
              ...sg,
              regionId: region,
              SecurityGroupPolicies: sgp.SecurityGroupPolicySet,
            }
          }),
        )

        securityGroups.push(...securityGroupWithPolicies)
      }
      return securityGroups
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.TENCENT_FAIL_TO_SYNC_SECURITY_GROUP,
      )
    }
  }
}
