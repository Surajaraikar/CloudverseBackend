import { DataSeed } from '../constants/data-seed.constant'
import { ResourceDataState } from '../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataModel } from '../../modules/cloud-resources/entities/resource-data.entity'
import { CustomCloudProvider } from '../enums/custom-cloud-provider.enum'
import { DashboardAssetType } from '../types/dashboard-asset'
import { ResourceCategoryEnum } from '../enums/resource-category.enum'

export const VALID_RESOURCE_CATEGORY = [
  ResourceCategoryEnum.COMPUTE,
  ResourceCategoryEnum.NETWORKING,
  ResourceCategoryEnum.STORAGE,
]

export default function DashboardAssetTransform(
  rawData: ResourceDataModel[],
): DashboardAssetType[] {
  return Object.values(CustomCloudProvider).map((provider) => {
    return {
      provider,
      assets: VALID_RESOURCE_CATEGORY.map((value) => {
        const label =
          DataSeed.resourceCategories.find((i) => i.name === value)?.label || ''
        const objCountResourceState = rawData
          .filter(
            (i) =>
              (i?.jobInfo?.resourceType?.category.name === value &&
                i?.jobInfo?.integration?.provider === provider) ||
              (i?.jobInfo?.resourceType?.category.name === value &&
                provider === CustomCloudProvider.ALL_PROVIDERS),
          )
          .reduce((result, current) => {
            const { resourceState } = current
            result[resourceState] = !result[resourceState]
              ? 1
              : result[resourceState] + 1
            return result
          }, {})

        const summary = Object.keys(objCountResourceState).map((status) => ({
          status: ResourceDataState[status],
          count: objCountResourceState[status],
        }))

        const total = summary.reduce(
          (result, current) => (result += current.count),
          0,
        )

        return {
          resourceCategory: { label, value },
          summary,
          total,
        }
      }),
    }
  })
}
