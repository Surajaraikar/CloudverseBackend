import { CostDailyInterface } from '@common/interfaces/cost-daily.interface'

export default function TccCostDailyTransform(
  jobInfoId: number,
  rawData: any[],
): CostDailyInterface[] {
  return rawData.map((item) => {
    return {
      cloudId: item.resourceId || '',
      jobInfoId: jobInfoId,
      startDate: new Date(item.date),
      endDate: new Date(item.date),
      amount: item.cost,
      amountInUsd: item.costInUsd,
      currencyUnit: item.currencyUnit,
    }
  })
}
