import { CostCommonInterface } from '@common/interfaces/cost-daily.interface'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'

export default function GcpCostDailyTransform(
  jobInfoId: number,
  rawData: any[],
): CostCommonInterface[] {
  return rawData[0].map((item) => {
    return {
      cloudId: item.cloudId || '',
      jobInfoId: jobInfoId,
      startDate: new Date(item.startDate.value),
      endDate: new Date(item.startDate.value),
      amount: item.costInUsd,
      amountInUsd: item.costInUsd,
      currencyUnit: CurrencyUnit.USD,
      clusterId: item.clusterId,
      onDemandCost: item.costInUsd,
      isSavingsApplied: item.discountInUsd !== 0,
    }
  })
}
