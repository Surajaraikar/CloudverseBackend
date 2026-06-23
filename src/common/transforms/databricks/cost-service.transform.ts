import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { CostServiceInterface } from '../../interfaces/cost-daily.interface'
import { DatabricksRawUsageCostInterface } from '../../interfaces/databricks/databricks-raw-usage-cost.interface'
import { StringUtils } from '../../../utils'

export default function DatabricksCostServiceTransform(
  integrationId: number,
  rawData: DatabricksRawUsageCostInterface[],
): CostServiceInterface[] {
  return rawData.map((cost) => {
    const { sku, amount, amountInUsd, date, currencyUnit } = cost
    return {
      skuId: sku,
      date: date || new Date(),
      serviceName: StringUtils.convertSnakeToCapitalized(sku),
      onDemandCost: amount || 0,
      onDemandCostInUsd: amountInUsd || 0,
      amount: amount || 0,
      amountInUsd: amountInUsd || 0,
      currencyUnit: currencyUnit || CurrencyUnit.USD,
      integrationId,
    }
  })
}
