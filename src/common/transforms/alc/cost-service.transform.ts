import { CostServiceInterface } from '../../interfaces/cost-daily.interface'
import * as $BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
export default function AlcCostServiceTransform(
  integrationId: number,
  rawData: $BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[],
): CostServiceInterface[] {
  return rawData.map((cost) => {
    const {
      productName,
      subscriptionType,
      billingDate,
      pretaxGrossAmount,
      pretaxAmount,
      invoiceDiscount,
      currency,
      productCode,
    } = cost

    return {
      skuId: productCode,
      integrationId,
      serviceName: productName,
      type: subscriptionType,
      date: new Date(billingDate),
      amount: pretaxGrossAmount,
      amountInUsd: pretaxGrossAmount,
      onDemandCost: pretaxAmount,
      onDemandCostInUsd: pretaxAmount,
      currencyUnit: currency,
      discount: invoiceDiscount,
    }
  })
}
