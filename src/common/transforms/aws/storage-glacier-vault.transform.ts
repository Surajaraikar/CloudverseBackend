import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsStorageGlacierVaultTransform(
  vault: any,
): ResourceDataInterface {
  const { CreationDate, VaultName } = vault
  return {
    cloudId: VaultName,
    name: vault?.Tags?.find((i) => i.Key === 'Name')?.Value || VaultName,
    variant: vault,
    resourceCreatedTime: CreationDate,
    regionId: vault?.regionId,
  }
}
