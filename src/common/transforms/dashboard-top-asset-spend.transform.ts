import { DataSeed } from '../constants/data-seed.constant'
import { ResourceDataModel } from '@modules/cloud-resources/entities/resource-data.entity'
import { CustomCloudProvider } from '../enums/custom-cloud-provider.enum'
import { ResourceCategoryEnum } from '../enums/resource-category.enum'
import { DashboardTopSpendAsset } from '@modules/cloud-resources/entities/dashboard-top-spend-asset.entity'

// Top category
export const VALID_RESOURCE_CATEGORY = [
  ResourceCategoryEnum.COMPUTE,
  ResourceCategoryEnum.STORAGE,
  ResourceCategoryEnum.NETWORKING,
  ResourceCategoryEnum.DATABASE,
]

export default function DashboardTopAssetSpendTransform(
  rawData: ResourceDataModel[],
): DashboardTopSpendAsset[] {
  return Object.values(CustomCloudProvider).map((provider) => {
    let totalAssetSpendByValidCategory = 0
    const totalAssetByProvider = rawData
      .filter(
        (i) =>
          i?.jobInfo?.integration?.provider === provider ||
          provider === CustomCloudProvider.ALL_PROVIDERS,
      )
      .reduce((result, current) => {
        return result + (current.accruedCost || 0)
      }, 0)

    // Count by provider and top category
    const assetByProviders = {
      provider,
      assets: VALID_RESOURCE_CATEGORY.map((value) => {
        const label =
          DataSeed.resourceCategories.find((i) => i.name === value)?.label || ''

        const totalSpendByCategory = rawData
          .filter(
            (i) =>
              (i?.jobInfo?.resourceType?.category.name === value &&
                i?.jobInfo?.integration?.provider === provider) ||
              (i?.jobInfo?.resourceType?.category.name === value &&
                provider === CustomCloudProvider.ALL_PROVIDERS),
          )
          .reduce((result, current) => {
            return result + (current.accruedCost || 0)
          }, 0)

        totalAssetSpendByValidCategory += totalSpendByCategory
        return {
          resourceCategory: { label, value },
          total: totalSpendByCategory,
        }
      }),
    }

    // Others category
    const otherLabel =
      DataSeed.resourceCategories.find(
        (i) => i.name === ResourceCategoryEnum.OTHERS,
      )?.label || ''

    assetByProviders.assets.push({
      resourceCategory: {
        label: otherLabel,
        value: ResourceCategoryEnum.OTHERS,
      },
      total: totalAssetByProvider - totalAssetSpendByValidCategory || 0,
    })
    return assetByProviders
  })
}
