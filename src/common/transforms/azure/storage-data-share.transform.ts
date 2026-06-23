import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureStorageDataShareTransform(
  dataShare: any,
): ResourceDataInterface {
  const state = dataShare?.properties?.provisioningState
  return {
    cloudId: dataShare?.id,
    name: dataShare?.name,
    variant: dataShare,
    resourceCreatedTime: new Date(dataShare?.properties?.createdAt),
    resourceState:
      (state &&
        ResourceStateMapper.STORAGE_DATA_SHARE.AZURE[
          state.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId: dataShare?.location,
  }
}
