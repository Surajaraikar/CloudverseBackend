import { CostMonthlyInterface } from '../../interfaces/cost-daily.interface'

export default function AzureCostMothlyTransform(
  jobInfoId: number,
  rawData: any[],
): CostMonthlyInterface[] {
  return rawData.map((item) => {
    const date = new Date(item.BillingMonth)
    date.setTime(date.getTime() - date.getTimezoneOffset() * 60 * 1000)
    return {
      cloudId: item.ResourceId || '',
      jobInfoId: jobInfoId,
      date,
      amount: item.PreTaxCost,
      amountInUsd: item.PreTaxCost,
      currencyUnit: item.Currency,
    }
  })
}
