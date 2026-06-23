import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostMonthlyInterface } from '../../interfaces/cost-daily.interface'
import { ArrayUtils } from '../../../utils'

export default function AwsCostMonthlyTransform(
  jobInfoId: number,
  rawData: ResultByTime[],
): CostMonthlyInterface[] {
  let results = []
  for (const cost of rawData) {
    const {
      Groups,
      TimePeriod: { Start },
    } = cost
    const data = Groups.map((gr) => {
      const { Keys, Metrics } = gr
      const cloudId =
        (!ArrayUtils.isEmpty(Keys) && Keys[0].split('$')?.[1]) || ''
      const netUnblendedCost = Metrics.NetUnblendedCost
      return {
        cloudId,
        jobInfoId,
        date: new Date(Start),
        amount: Number(netUnblendedCost?.Amount),
        amountInUsd: Number(netUnblendedCost?.Amount),
        currencyUnit: netUnblendedCost?.Unit || CurrencyUnit.USD,
        onDemandCost: Number(Metrics.UnblendedCost?.Amount),
      }
    }).filter((i) => i.cloudId)

    results = [...results, ...data]
  }
  return results
}
