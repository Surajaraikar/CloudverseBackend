import { sqladmin_v1beta4 } from 'googleapis'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import GcpUtils from '../../../../../utils/gcp.utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpRdsInstanceService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<any[]> {
    try {
      const { cloudIdentity: project, credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const auth = GcpUtils.GoogleAPIAuth(decryptedCredentials)
      const response = new sqladmin_v1beta4.Sqladmin({
        auth: auth,
      })
      const responseData = await response.instances.list({
        project: project,
      })
      return responseData?.data?.items || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.GCP_FAIL_TO_RDS_INSTANCE)
    }
  }
}
