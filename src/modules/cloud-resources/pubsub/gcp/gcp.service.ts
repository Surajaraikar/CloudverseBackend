import { pubsub_v1 } from 'googleapis'
import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import GcpUtils from '../../../../utils/gcp.utils'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'

@Injectable()
export class GcpPubSubService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<any[]> {
    try {
      const { cloudIdentity: project, credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const auth = GcpUtils.GoogleAPIAuth(decryptedCredentials)
      const client = new pubsub_v1.Pubsub({
        auth: auth,
      })
      const responseData = await client.projects.topics.list({
        project: `projects/${project}`,
      })

      return responseData?.data?.topics || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.GCP_FAIL_TO_PUB_SUB)
    }
  }
}
