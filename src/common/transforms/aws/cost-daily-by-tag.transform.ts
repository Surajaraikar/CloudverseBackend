import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostDailyInterface } from '../../interfaces/cost-daily.interface'

export default function AwsCostDailyByTagTransform(
  jobInfoId: number,
  rawData: ResultByTime[],
): CostDailyInterface[] {
  let results = []
  for (const cost of rawData) {
    const {
      Groups,
      TimePeriod: { Start },
    } = cost
    const data = []
    Groups.forEach((gr) => {
      const { Keys, Metrics } = gr
      let cloudId = Keys[0]
      if (cloudId.indexOf('$') > -1) {
        cloudId = Keys[0].split('$')[1]
      }
      if (cloudId) {
        const netAmortizedCost = Metrics.NetAmortizedCost
        const usageQuantity = Metrics.UsageQuantity?.Amount
        const usageUnit = Metrics.UsageQuantity?.Unit
        const option = {
          cloudId,
          jobInfoId,
          startDate: new Date(Start),
          endDate: new Date(Start),
          amount: netAmortizedCost?.Amount
            ? Number(netAmortizedCost?.Amount)
            : 0,
          amountInUsd: netAmortizedCost?.Amount
            ? Number(netAmortizedCost?.Amount)
            : 0,
          currencyUnit: netAmortizedCost?.Unit || CurrencyUnit.USD,
          usageQuantity: usageQuantity ? Number(usageQuantity) : null,
          usageUnit: usageUnit || null,
          credit: Number(gr['credit']) || 0,
          isSavingsApplied: gr['isSavingsApplied'] || false,
          onDemandCost: Metrics.AmortizedCost?.Amount
            ? Number(Metrics.AmortizedCost?.Amount)
            : null,
        }

        data.push(option)
      }
    })

    results = [...results, ...data]
  }

  return results
}
