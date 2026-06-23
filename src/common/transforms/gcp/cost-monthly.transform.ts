import { CostMonthlyInterface } from '../../interfaces/cost-daily.interface'

export default function GcpCostMonthlyTransform(
  jobInfoId: number,
  rawData: any[],
): CostMonthlyInterface[] {
  return rawData[0].map((item) => ({
    cloudId: item.cloudId || '',
    jobInfoId: jobInfoId,
    date: new Date(item.date),
    amount: item.cost,
    amountInUsd: item.costInUsd,
    currencyUnit: item.currency,
  }))
}
