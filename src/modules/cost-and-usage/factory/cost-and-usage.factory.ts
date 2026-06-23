import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@prisma/client'
import { AwsCostAndUsageService } from '../aws/aws-cur.service'
import { AzureCostAndUsageService } from '../azure/azure-cur.service'
import { CostAndUsageBase } from '../base/cost-and-usage.base'
import { DatabricksCostAndUsageService } from '../databricks/databricks-cur.service'
import { GcpCostAndUsageService } from '../gcp/gcp-cur.service'
import { OracleCostAndUsageService } from '../oci/oracle-cur.service'

@Injectable()
export class CostAndUsageFactory {
  constructor(
    private awsCostAndUsageService: AwsCostAndUsageService,
    private azureCostAndUsageService: AzureCostAndUsageService,
    private gcpCostAndUsageService: GcpCostAndUsageService,
    private databricksCostAndUsageService: DatabricksCostAndUsageService,
    private oracleCostAndUsageService: OracleCostAndUsageService,
  ) {}

  private logger = new Logger(CostAndUsageFactory.name)

  getCostAndUsageService(
    provider: CloudProvider,
  ): CostAndUsageBase<unknown, unknown, unknown> {
    this.logger.log(`CostType: ${provider}`)
    switch (provider) {
      case CloudProvider.AWS:
        return this.awsCostAndUsageService
      case CloudProvider.AZURE:
        return this.azureCostAndUsageService
      case CloudProvider.GCP:
        return this.gcpCostAndUsageService
      case CloudProvider.DATABRICKS:
        return this.databricksCostAndUsageService
      case CloudProvider.ORACLE:
        return this.oracleCostAndUsageService

      default:
        this.logger.warn(`CUR service of ${provider} not found!`)
        return null
    }
  }
}
