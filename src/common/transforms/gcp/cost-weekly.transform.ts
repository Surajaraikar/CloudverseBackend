import { CostWeeklyInterface } from '../../interfaces/cost-daily.interface'

export default function GcpCostWeeklyTransform(
  jobInfoId: number,
  rawData: any[],
): CostWeeklyInterface[] {
  return rawData[0].map((item) => ({
    cloudId: item.cloudId || '',
    jobInfoId: jobInfoId,
    weekOfYear: item.weekOfYear,
    year: item.year,
    startDate: new Date(item.week_start.value),
    endDate: new Date(item.week_end.value),
    amount: item.cost,
    amountInUsd: item.costInUsd,
    currencyUnit: item.currency,
  }))
}
