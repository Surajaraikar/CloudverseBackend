import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import {
  ComputeManagementClient,
  VirtualMachine,
  VirtualMachineSize,
} from '@azure/arm-compute'
import { AzureCredentialsInterface } from '../../../../../common/interfaces/azure'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { Integration } from '../../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { AzureUtils } from '../../../../../utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

export interface AzureVirtualMachine extends VirtualMachine {
  vmHardwareInfo?: VirtualMachineSize
}

@Injectable()
export class AzureCeInstanceService
  implements CloudApiMethodsInterface<AzureVirtualMachine>
{
  private logger = new Logger(this.constructor.name)

  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<AzureVirtualMachine[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const { tenantId, subscriptionId, clientId, clientSecret } =
        decryptedCredentials as AzureCredentialsInterface

      const computeClient = new ComputeManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      const vmList = (await (
        await computeClient.virtualMachines.listAll().byPage().next()
      ).value) as AzureVirtualMachine[]

      const vmListWithHardwareInfo = await Promise.all(
        vmList.map(async (vm) => {
          const vmSize = await this.getVmSize({ computeClient, vm, tenantId })

          return {
            ...vm,
            vmHardwareInfo: vmSize,
          }
        }),
      )
      return vmListWithHardwareInfo
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.AZURE_FAIL_TO_SYNC_INSTANCE)
    }
  }

  private async getVmSize({
    computeClient,
    vm,
    tenantId,
  }: {
    vm: AzureVirtualMachine
    tenantId: string
    computeClient: ComputeManagementClient
  }): Promise<VirtualMachineSize> {
    try {
      const resourceGroupName = AzureUtils.getResourceGroupFromInstanceId(vm.id)
      const availableVmSizes = (await (
        await computeClient.virtualMachines
          .listAvailableSizes(resourceGroupName, vm.name)
          .byPage()
          .next()
      ).value) as VirtualMachineSize[]

      const vmSize = availableVmSizes.find(
        (size) => size.name === vm.hardwareProfile.vmSize,
      )

      return vmSize
    } catch (e) {
      this.logger.warn(
        `Failed to get VM Size for VM [${vm.id}] - Org [${tenantId}]`,
        e,
      )
      return undefined
    }
  }
}
