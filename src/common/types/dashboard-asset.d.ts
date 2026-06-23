import { CustomCloudProvider } from '../enums/custom-cloud-provider.enum'
import {
  DashboardAssetDataType,
  DashboardTopAssetDataType,
} from './dashboard-asset-data'

export type DashboardAssetType = {
  provider: CustomCloudProvider
  assets: DashboardAssetDataType[]
}

export type DashboardTopAssetType = {
  provider: CustomCloudProvider
  assets: DashboardTopAssetDataType[]
}
