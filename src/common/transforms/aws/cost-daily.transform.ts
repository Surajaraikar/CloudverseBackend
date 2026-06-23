import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostDailyInterface } from '../../interfaces/cost-daily.interface'

export default function AwsCostDailyTransform(
  jobInfoId: number,
  rawData: ResultByTime[],
): CostDailyInterface[] {
  let results = []
  for (const cost of rawData) {
    const {
      Groups,
      TimePeriod: { Start },
    } = cost
    const data = Groups.map((gr) => {
      const { Keys, Metrics } = gr
      let cloudId = Keys[0]
      if (cloudId.indexOf('$') > -1) {
        cloudId = Keys[0].split('$')[1]
      }

      const netUnblendedCost = Metrics.NetUnblendedCost
      const usageQuantity = Metrics.UsageQuantity?.Amount
      const usageUnit = Metrics.UsageQuantity?.Unit
      return {
        cloudId,
        jobInfoId,
        startDate: new Date(Start),
        endDate: new Date(Start),
        amount: Number(netUnblendedCost?.Amount),
        amountInUsd: Number(netUnblendedCost?.Amount),
        currencyUnit: netUnblendedCost?.Unit || CurrencyUnit.USD,
        usageQuantity: usageQuantity ? Number(usageQuantity) : null,
        usageUnit: usageUnit || null,
        credit: Number(gr['credit']) || 0,
        isSavingsApplied: gr['isSavingsApplied'] || false,
        onDemandCost: Number(Metrics.UnblendedCost?.Amount) || undefined,
      }
    }).filter((i) => i.cloudId)

    results = [...results, ...data]
  }

  return results
}
