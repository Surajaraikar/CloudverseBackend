import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import DateUtil from '../../../utils/date.util'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'
export default function AzureCostBillingTransform(
  jobInfoId: number,
  rawData: any[],
): CostBillingInterface[] {
  return rawData.map((cost) => {
    const { CostUSD, UsageDate } = cost
    const formattedDate = DateUtil.stringToDate(UsageDate.toString())
    return {
      jobInfoId,
      date: formattedDate,
      billingCycle: moment(formattedDate).utc().format(DATE_FORMAT.YM),
      amount: Number(CostUSD),
      amountInUsd: Number(CostUSD),
      currencyUnit: CurrencyUnit.USD, // Since we use the CostUSD field, Azure returns the cost converted in USD
    }
  })
}
