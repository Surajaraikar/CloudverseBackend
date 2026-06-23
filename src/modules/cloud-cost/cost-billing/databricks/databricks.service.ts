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
import { CurrencyUnit } from '../../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { DatabricksCostBillingInterface } from '../../../../common/interfaces/databricks/databricks-cost-billing.interface'

@Injectable()
export class DatabricksCostBillingApiService
  implements CloudApiMethodsInterface<any>
{
  private logger = new Logger(DatabricksCostBillingApiService.name)

  constructor(
    private readonly securityService: SecurityService,
    readonly prisma: PrismaService,
  ) {}

  async fetchAll(integration: Integration): Promise<any[]> {
    if (integration.isSyncHistorical) {
      return this.fetchCostHistorical(integration)
    }
    const thisMonth = moment.utc().format(DATABRICKS_BILLDATE_FORMAT)
    return this.fetchCostByMonth(integration, thisMonth)
  }

  async fetchCostByMonth(
    integration: Integration,
    month: string, // YYYY-MM
  ): Promise<any[]> {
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
    return this.groupDataByMonth(data, month)
  }

  async fetchCostHistorical(integration: Integration): Promise<any[]> {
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

  async groupDataByMonth(
    data: any[],
    month: string,
  ): Promise<DatabricksCostBillingInterface[]> {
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
      },
    })
    const skuPricingMap = new Map<string, number>()
    for (const sku of skusPricing) {
      skuPricingMap.set(sku.skuName, sku.defaultPricing)
    }
    const dailyCost = new Map<string, DatabricksCostBillingInterface>()
    for (const item of data) {
      const pricing = skuPricingMap.get(item.sku)
      const date = moment.utc(item.timestamp).format('YYYY-MM-DD')
      if (pricing) {
        const cost = item.dbus * pricing
        if (dailyCost.has(date)) {
          const current = dailyCost.get(date)
          current.amount += cost
          current.amountInUsd += cost
        } else {
          dailyCost.set(date, {
            billingCycle: month,
            date: moment.utc(date).toDate(),
            amount: cost,
            amountInUsd: cost,
            currencyUnit: CurrencyUnit.USD,
          })
        }
      }
    }
    return Array.from(dailyCost.values())
  }
}
