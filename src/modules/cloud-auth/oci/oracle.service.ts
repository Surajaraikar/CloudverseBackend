import * as ociIdentity from 'oci-identity'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { OracleCredentialsInterface } from '@common/interfaces/oci/oci-credentials.interface'
import { CipherData } from '../../../common/types/cipher-credentials'
import { SecurityService } from '../../security/security.service'
import OCIUtils from '@utils/oci.utils'

@Injectable()
export class CloudAuthOracleService {
  private logger = new Logger(CloudAuthOracleService.name)
  constructor(private readonly securityService: SecurityService) {}

  async checkOracleAccessStatus(integration: Integration): Promise<boolean> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials as CipherData,
      )
      const { tenancyId, userId, region } =
        decryptedCredentials as OracleCredentialsInterface

      const idenClient = new ociIdentity.IdentityClient({
        authenticationDetailsProvider: OCIUtils.getOCIProvider(
          tenancyId,
          userId,
          region,
        ),
      })

      const listRegionSubscriptionsRequest: ociIdentity.requests.ListRegionSubscriptionsRequest =
        {
          tenancyId: tenancyId,
        }

      const listRegionSubcriptResponse =
        await idenClient.listRegionSubscriptions(listRegionSubscriptionsRequest)

      const homeRegion =
        listRegionSubcriptResponse?.items?.find(
          (item) => item.status === 'READY' && item.isHomeRegion,
        )?.regionName ?? ''

      return region === homeRegion // return boolean if(region === homeRegion)
    } catch (error) {
      this.logger.error('API call failed:', error)
      // if api call error, return false
      return false
    }
  }
}
