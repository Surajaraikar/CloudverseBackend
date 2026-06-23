import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'

export default function DatabricksCostBillingTransform(
  jobInfoId: number,
  rawData: any[],
): CostBillingInterface[] {
  return rawData.map((cost) => {
    return {
      ...cost,
      jobInfoId,
      currencyUnit: CurrencyUnit.USD,
    }
  })
}
