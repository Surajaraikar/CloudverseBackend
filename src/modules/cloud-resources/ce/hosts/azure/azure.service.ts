import { AzureUtils } from '../../../../../utils'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ComputeManagementClient, DedicatedHost } from '@azure/arm-compute'
import { BadRequestException, Injectable } from '@nestjs/common'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AzureCeHostService
  implements CloudApiMethodsInterface<DedicatedHost>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration) {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { subscriptionId, tenantId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const computeClient = new ComputeManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )
      const groups =
        await computeClient.dedicatedHostGroups.listBySubscription()
      const result = await (await groups.byPage().next()).value
      let hosts = []
      if (result.length) {
        for (const group of result) {
          const parseData = group.id.split('/')
          const resourceName = parseData[4]
          const groupName = group.name
          const hostsGroup = await computeClient.dedicatedHosts.listByHostGroup(
            resourceName,
            groupName,
          )
          const resultHosts = await (await hostsGroup.byPage().next()).value

          if (resultHosts.length) {
            hosts = [...hosts, ...resultHosts]
          }
        }
      }
      return hosts
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_HOST)
    }
  }
}
