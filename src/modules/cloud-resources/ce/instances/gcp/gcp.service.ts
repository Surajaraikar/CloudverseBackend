import { Injectable } from '@nestjs/common'
import { GcpCredentialsInterface } from '../../../../../common/interfaces/gcp-credentials.interface'
import { InstancesClient } from '@google-cloud/compute'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import { Integration } from '@prisma/client'
import GcpTransformResultsAsyncToArray from '../../../../../common/transforms/gcp/cloud-response.transform'
import IInstance = google.cloud.compute.v1.IInstance
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { MachineTypesClient } from '@google-cloud/compute/build/src/v1'
import GcpUtils from '@utils/gcp.utils'

export interface GcpCeInstanceInterface extends IInstance {
  cvtMachineTypeInfo?: google.cloud.compute.v1.IMachineType
}

@Injectable()
export class GcpCeInstanceService
  implements CloudApiMethodsInterface<GcpCeInstanceInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration) {
    const { credentials, cloudIdentity: project } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const computeClient = new InstancesClient({
      credentials: decryptedCredentials as GcpCredentialsInterface,
      project,
    })
    const resultsAsync = computeClient.aggregatedListAsync({ project })
    const instances: GcpCeInstanceInterface[] =
      await GcpTransformResultsAsyncToArray(resultsAsync, 'instances')

    // Fetch & map machine type data
    const machineTypeClient = new MachineTypesClient({
      credentials: decryptedCredentials as GcpCredentialsInterface,
      project,
    })
    for (const x of instances) {
      // ? Ref docs: https://cloud.google.com/compute/docs/reference/rest/v1/machineTypes
      const machineTypeName = GcpUtils.getCeMachineTypeName(x.machineType)
      const zone = x.zone?.split('/')[1]

      const machineTypeList = await machineTypeClient.get({
        project,
        zone,
        machineType: machineTypeName,
      })

      x.cvtMachineTypeInfo = { ...machineTypeList?.[0] }
    }

    return instances
  }
}
