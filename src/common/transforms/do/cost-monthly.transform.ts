import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { DoCostMonthlyInterface } from '../../interfaces/do'
import { CostMonthlyInterface } from '../../interfaces/cost-daily.interface'
import { StringUtils } from '../../../utils'

export default function DoCostMonthlyTransform(
  jobInfoId: number,
  rawData: DoCostMonthlyInterface[],
): CostMonthlyInterface[] {
  return rawData
    .map((item) => {
      return {
        cloudId:
          item.resource_id ||
          item.resource_uuid ||
          StringUtils.getIpAddressFromText(item.description) ||
          '',
        jobInfoId: jobInfoId,
        date: new Date(item.period),
        amount: parseFloat(item.amount),
        amountInUsd: parseFloat(item.amount),
        currencyUnit: CurrencyUnit.USD,
      }
    })
    .filter((i) => !!i.cloudId)
}
