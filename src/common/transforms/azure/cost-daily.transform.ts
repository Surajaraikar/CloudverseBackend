import { AzureUtils } from '@utils'
import { CostDailyInterface } from '../../interfaces/cost-daily.interface'

export default function AzureCostDailyTransform(
  jobInfoId: number,
  rawData: any[],
): CostDailyInterface[] {
  return rawData.map((item) => {
    const date = AzureUtils.parseAzureDate(item.UsageDate.toString())

    return {
      cloudId: item.ResourceId || '',
      jobInfoId: jobInfoId,
      startDate: date,
      endDate: date,
      amount: item.PreTaxCost,
      amountInUsd: item.PreTaxCost,
      currencyUnit: item.Currency,
      onDemandCost: item.UsagePreTaxCost,
      isSavingsApplied: item.UsagePreTaxCost > item.PreTaxCost,
    }
  })
}
