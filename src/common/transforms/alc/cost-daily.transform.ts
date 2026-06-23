import { DescribeInstanceBillResponseBodyDataItems } from '@alicloud/bssopenapi20171214'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostDailyInterface } from '../../interfaces/cost-daily.interface'

export default function AlcCostDailyTransform(
  jobInfoId: number,
  rawData: DescribeInstanceBillResponseBodyDataItems[],
): CostDailyInterface[] {
  const data: DescribeInstanceBillResponseBodyDataItems[] = []
  rawData.forEach((item) => {
    const pos = data.findIndex(
      (d) =>
        d.instanceID === item.instanceID && d.billingDate === item.billingDate,
    )

    if (pos >= 0) {
      data[pos].pretaxGrossAmount =
        data[pos].pretaxGrossAmount + item.pretaxGrossAmount
    } else {
      data.push(item)
    }
  })

  return data.map((costDaily) => {
    const { instanceID, billingDate, pretaxGrossAmount, currency } = costDaily
    const instanceSplits = instanceID?.split(';')
    const cloudId = instanceSplits?.length > 0 ? instanceSplits[0] : instanceID
    return {
      cloudId,
      jobInfoId,
      startDate: new Date(billingDate),
      endDate: new Date(billingDate),
      amount: Number(pretaxGrossAmount),
      amountInUsd: Number(pretaxGrossAmount),
      currencyUnit: currency || CurrencyUnit.USD,
    }
  })
}
