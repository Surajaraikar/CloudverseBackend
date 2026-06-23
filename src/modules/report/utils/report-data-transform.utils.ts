import { CloudProvider, ResourceDataState } from '@prisma/client'
import { ReportAggregatedBy } from '@common/enums/report-type.enum'
import { ReportAssetRegion } from '../entities/report-asset.entity'

export namespace ReportDataTransform {
  export const transformAssetPerspectiveToExportOnDemand = (
    asset,
    aggregatedBy: ReportAggregatedBy | string = ReportAggregatedBy.ASSET,
  ): CostReportPerspectiveAssetTransformed => {
    let name: string
    // Unify name
    switch (aggregatedBy) {
      case ReportAggregatedBy.ASSET: {
        name = asset.name
        break
      }
      case ReportAggregatedBy.PERSPECTIVE: {
        name = asset.perspectiveName
        break
      }
      case ReportAggregatedBy.ACCOUNT: {
        name = '<account_name>'
        break
      }
      case ReportAggregatedBy.PROVIDER: {
        name = '<provider_name>'
        break
      }
    }

    const transform: CostReportPerspectiveAssetTransformed = {
      id: asset.id,
      name: name,
      account: asset.resourceData.integrationName,
      provider: asset.resourceData.provider as CloudProvider,
      category: asset.resourceData.category,
      totalCost: asset.totalCost,
      date: asset.date,
      previousCost: asset.previousCost,
      costDifference: asset.costDifference,
      perspectiveId: asset.perspectiveId,
      perspectiveName: asset.perspectiveName,
      resourceDataId: asset.resourceDataId,
      // Fixme: When Cost Annalytic feature done
      // usage: 0,
    }

    return transform
  }

  /**
   * SCHEDULED REPORT - Asset data transform
   */
  export const transformAssetToExport = (record) => {
    const {
      id,
      name,
      integration,
      category,
      region,
      totalCost,
      status,
      resourceCreatedTime,
      resourceDataId,
      date,
    } = record
    return {
      id,
      name,
      date,
      account: integration?.name, // ? Some record doesn't have integration data.
      provider: integration?.provider as CloudProvider, // ? Some record doesn't have integration data.
      region: {
        // ? Some old report snapshot record doesn't have region. So we need to check before parsing
        name: (region as unknown as ReportAssetRegion)?.name,
        label: (region as unknown as ReportAssetRegion)?.label,
      },
      category,
      totalCost,
      resourceDataId,
      createdAt: resourceCreatedTime,
      status: status as ResourceDataState,
    }
  }
  // ------------ typings -------------
  type CostReportPerspectiveAssetTransformed = {
    id: number
    name: string
    account: string
    provider: string
    category: string
    totalCost: string
    date: Date
    previousCost: number
    costDifference: number
    perspectiveId: number
    perspectiveName: number
    resourceDataId: number
    // Fixme: When Cost Annalytic feature done
    // usage: 0
  }
}
