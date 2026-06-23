import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '../../../integrations/entities/integration.entity'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { DatabricksCredentialsInterface } from '../../../../common/interfaces/databricks/databricks-credentials.interface'
import DataBricksUtils from '../../../../utils/databricks.utils'
import * as moment from 'moment'
import { PrismaService } from '../../../prisma/prisma.service'
import {
  DATABRICKS_BILLDATE_FORMAT,
  DATABRICKS_HISTORICAL_BILLING_MAX_MONTH,
} from '../../../../common/constants/databricks.constant'
import { DatabricksRawUsageCostInterface } from '../../../../common/interfaces/databricks/databricks-raw-usage-cost.interface'
import { CurrencyUnit } from '../../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { Prisma } from '@prisma/client'

@Injectable()
export class DatabricksCostTagService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(DatabricksCostTagService.name)

  constructor(
    private readonly securityService: SecurityService,
    readonly prisma: PrismaService,
  ) {}

  async fetchAll(
    integration: Integration,
  ): Promise<DatabricksRawUsageCostInterface[]> {
    if (integration.isSyncHistorical) {
      return this.fetchCostHistorical(integration)
    }
    const thisMonth = moment.utc().format(DATABRICKS_BILLDATE_FORMAT)
    return this.fetchCostByMonth(integration, thisMonth)
  }

  async fetchCostByMonth(
    integration: Integration,
    month: string, // YYYY-MM
  ): Promise<DatabricksRawUsageCostInterface[]> {
    const credentials = integration.credentials as CipherData

    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as DatabricksCredentialsInterface
    const { prefix, workspaceId } = decryptedCredentials
    const data = await DataBricksUtils.getDatabricksBillableUsage(
      prefix,
      workspaceId,
      month,
    )
    return this.CalculateCostInUsd(
      integration.id,
      data.map((item) => ({ ...item, workspaceId, orgId: integration.orgId })),
    )
  }

  async fetchCostHistorical(
    integration: Integration,
  ): Promise<DatabricksRawUsageCostInterface[]> {
    const thisMonth = moment.utc().startOf('month')
    const startMonth = thisMonth
      .clone()
      .subtract(DATABRICKS_HISTORICAL_BILLING_MAX_MONTH, 'month')
    const result = []
    for (
      let month = startMonth;
      month.isSameOrBefore(thisMonth, 'month');
      month = month.add(1, 'month')
    ) {
      try {
        const data = await this.fetchCostByMonth(
          integration,
          month.format(DATABRICKS_BILLDATE_FORMAT), // YYYY-MM
        )
        result.push(...data)
      } catch (error) {
        this.logger.error(
          `Error fetching databricks cost for month ${month}: ${error}`,
        )
      }
    }
    return result
  }

  async CalculateCostInUsd(
    integrationId: number,
    data: DatabricksRawUsageCostInterface[],
  ): Promise<DatabricksRawUsageCostInterface[]> {
    const skuSet = new Set<string>()
    for (const item of data) {
      skuSet.add(item.sku)
    }
    const skusPricing = await this.prisma.databricksSkuPricing.findMany({
      where: {
        skuName: {
          in: Array.from(skuSet),
        },
      },
      select: {
        skuName: true,
        defaultPricing: true,
        region: true,
        serviceName: true,
        usageUnit: true,
      },
    })
    const skuPricingMap = new Map<
      string,
      {
        defaultPricing: number
        region: string
        serviceName: string
      }
    >()
    for (const sku of skusPricing) {
      const { defaultPricing, region, serviceName } = sku
      skuPricingMap.set(sku.skuName, {
        defaultPricing,
        region,
        serviceName,
      })
    }
    return data.map((item) => {
      const pricingInfo = skuPricingMap.get(item.sku)
      const { defaultPricing, region, serviceName } = pricingInfo

      const date = moment.utc(item.timestamp).format('YYYY-MM-DD')
      if (pricingInfo) {
        const cost = item.dbus * defaultPricing
        return {
          ...item,
          integrationId,
          pullFromIntegrationId: integrationId,
          orgId: item.orgId,
          workspaceId: item.workspaceId,
          timestamp: item.timestamp || date,
          sku: item.sku,
          dbus: item.dbus,
          cost: cost,
          amount: cost,
          amountInUsd: cost,
          currencyUnit: CurrencyUnit.USD,
          region,
          serviceName,
        }
      }
      return item
    })
  }
}
