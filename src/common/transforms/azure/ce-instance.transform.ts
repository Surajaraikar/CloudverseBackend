import { AzureUtils } from '../../../utils'
import { AzureCredentialsInterface } from '../../interfaces/azure'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { ComputeManagementClient, VirtualMachine } from '@azure/arm-compute'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Logger } from '@nestjs/common'

const logger = new Logger('AzureCeInstanceTransform')

export default async function AzureCeInstanceTransform(
  decryptedCredentials: AzureCredentialsInterface,
  instance: VirtualMachine,
): Promise<ResourceDataInterface> {
  const { tenantId, subscriptionId, clientId, clientSecret } =
    decryptedCredentials
  const computeClient = new ComputeManagementClient(
    AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
    subscriptionId,
  )

  const { id, name, location, vmId } = instance
  const instanceStatus = await AzureUtils.getInstanceStatusFromAzure(
    computeClient,
    AzureUtils.getResourceGroupFromInstanceId(id),
    name,
  ).catch((err) => logger.error(err))

  return {
    name: name || String(vmId),
    cloudId: String(id),
    variant: instance,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.AZURE].CREATED_AT],
    ),
    resourceState:
      (instanceStatus &&
        ResourceStateMapper.INSTANCE.AZURE[
          instanceStatus.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: location,
  }
}
