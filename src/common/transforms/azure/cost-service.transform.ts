import { CostServiceInterface } from '../../interfaces/cost-daily.interface'
import { AzureServiceInterface } from '../../../common/interfaces/azure/service.interface'
import { AzureUtils } from '@utils'

export default function AzureCostServiceTransform(
  integrationId: number,
  rawData: AzureServiceInterface[],
): CostServiceInterface[] {
  return rawData.map(
    ({
      PreTaxCost,
      UsageDate,
      ServiceName,
      UsagePreTaxCost,
      Currency,
    }: AzureServiceInterface) => {
      const date = AzureUtils.parseAzureDate(UsageDate.toString())
      return {
        integrationId,
        serviceName: ServiceName,
        date: date,
        amount: PreTaxCost,
        amountInUsd: PreTaxCost,
        onDemandCost: UsagePreTaxCost,
        onDemandCostInUsd: UsagePreTaxCost,
        currencyUnit: Currency,
      }
    },
  )
}
