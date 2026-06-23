import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import { Integration } from '@prisma/client'
import { AddressesClient } from '@google-cloud/compute'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import IAddress = google.cloud.compute.v1.IAddress
import GcpTransformResultsAsyncToArray from '../../../../../common/transforms/gcp/cloud-response.transform'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { Injectable } from '@nestjs/common'

@Injectable()
export class GcpCeElasticIpsService
  implements CloudApiMethodsInterface<IAddress>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<IAddress[]> {
    const { credentials, cloudIdentity: project } = integration
    const addressesClient = new AddressesClient({
      credentials: (await this.securityService.decrypt(
        credentials as CipherData,
      )) as GcpCredentialsInterface,
      project,
    })
    const resultsAsync = await addressesClient.aggregatedListAsync({ project })
    return await GcpTransformResultsAsyncToArray(resultsAsync, 'addresses')
  }
}
