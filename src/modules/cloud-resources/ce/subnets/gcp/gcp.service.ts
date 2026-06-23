import { Integration } from '@prisma/client'
import { BadRequestException, Injectable } from '@nestjs/common'
import { google } from '@google-cloud/compute/build/protos/protos'
import { SubnetworksClient } from '@google-cloud/compute'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import ISubnetwork = google.cloud.compute.v1.ISubnetwork
import GcpTransformResultsAsyncToArray from '../../../../../common/transforms/gcp/cloud-response.transform'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class GcpCeSubnetService
  implements CloudApiMethodsInterface<ISubnetwork>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<ISubnetwork[]> {
    try {
      const { credentials, cloudIdentity: project } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const subnetsClient = new SubnetworksClient({
        credentials: decryptedCredentials as GcpCredentialsInterface,
        project,
      })

      const resultsAsync = await subnetsClient.aggregatedListAsync({ project })
      return await GcpTransformResultsAsyncToArray(resultsAsync, 'subnetworks')
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.GCP_FAIL_TO_SYNC_SUBNET)
    }
  }
}
