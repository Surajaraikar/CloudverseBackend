import { CostServiceInterface } from '../../interfaces/cost-daily.interface'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { GcpServiceInterface } from '../../../common/interfaces/gcp/service.interface'

export default function GcpCostServiceTransform(
  integrationId: number,
  rawData: GcpServiceInterface[],
): CostServiceInterface[] {
  return rawData.map(
    ({
      skuId,
      serviceName,
      date,
      cost,
      costInUsd,
      discountInUsd,
    }: GcpServiceInterface) => ({
      skuId,
      integrationId,
      serviceName: serviceName,
      date: new Date(date),
      amount: cost,
      amountInUsd: costInUsd,
      onDemandCost: cost,
      onDemandCostInUsd: costInUsd,
      currencyUnit: CurrencyUnit.USD,
      type: null,
      discount: discountInUsd,
    }),
  )
}
