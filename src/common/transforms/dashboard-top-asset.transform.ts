import { DataSeed } from '../constants/data-seed.constant'
import { ResourceDataModel } from '../../modules/cloud-resources/entities/resource-data.entity'
import { CustomCloudProvider } from '../enums/custom-cloud-provider.enum'
import { DashboardTopAssetType } from '../types/dashboard-asset'
import { ResourceCategoryEnum } from '../enums/resource-category.enum'

// Top category
export const VALID_RESOURCE_CATEGORY = [
  ResourceCategoryEnum.COMPUTE,
  ResourceCategoryEnum.STORAGE,
  ResourceCategoryEnum.NETWORKING,
  ResourceCategoryEnum.DATABASE,
]

export default function DashboardTopAssetTransform(
  rawData: ResourceDataModel[],
): DashboardTopAssetType[] {
  return Object.values(CustomCloudProvider).map((provider) => {
    let totalAssetByValidCategory = 0
    const totalAssetByProvider = rawData.filter(
      (i) =>
        i?.jobInfo?.integration?.provider === provider ||
        provider === CustomCloudProvider.ALL_PROVIDERS,
    ).length

    // Count by provider and top category
    const assetByProviders: DashboardTopAssetType = {
      provider,
      assets: VALID_RESOURCE_CATEGORY.map((categoryName) => {
        const label =
          DataSeed.resourceCategories.find((i) => i.name === categoryName)
            ?.label || ''

        const totalByCategory = rawData.filter(
          (item) =>
            item?.jobInfo?.resourceType?.category.name === categoryName &&
            (item?.jobInfo?.integration?.provider === provider ||
              provider === CustomCloudProvider.ALL_PROVIDERS),
        ).length

        totalAssetByValidCategory += totalByCategory
        return {
          resourceCategory: { label, value: categoryName },
          total: totalByCategory,
        }
      }),
    }

    // Others category
    assetByProviders.assets.push({
      resourceCategory: {
        label:
          DataSeed.resourceCategories.find(
            (i) => i.name === ResourceCategoryEnum.OTHERS,
          )?.label || '',
        value: ResourceCategoryEnum.OTHERS,
      },
      total: totalAssetByProvider - totalAssetByValidCategory || 0,
    })

    return assetByProviders
  })
}
