import { CostQuarterlyInterface } from '../../interfaces/cost-daily.interface'

export default function GcpCostWeeklyTransform(
  jobInfoId: number,
  rawData: any[],
): CostQuarterlyInterface[] {
  return rawData[0].map((item) => ({
    cloudId: item.cloudId || '',
    jobInfoId: jobInfoId,
    quarterOfYear: item.quarterOfYear,
    year: item.year,
    startDate: new Date(item.quarter_start.value),
    endDate: new Date(item.quarter_end.value),
    amount: item.cost,
    amountInUsd: item.costInUsd,
    currencyUnit: item.currency,
  }))
}
