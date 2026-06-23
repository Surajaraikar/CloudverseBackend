import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostBillingInterface } from '../../interfaces/cost-daily.interface'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'
import * as $BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
export default function AlcCostBillingTransform(
  jobInfoId: number,
  rawData: $BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[],
): CostBillingInterface[] {
  return rawData.map((cost) => {
    const { billingDate, currency, pretaxGrossAmount } = cost

    return {
      jobInfoId,
      billingCycle: moment(billingDate).format(DATE_FORMAT.YM),
      date: moment.utc(billingDate).toDate(), // Parse date as UTC not convert to UTC
      amount: pretaxGrossAmount,
      amountInUsd: pretaxGrossAmount,
      currencyUnit: currency || CurrencyUnit.USD,
    }
  })
}
