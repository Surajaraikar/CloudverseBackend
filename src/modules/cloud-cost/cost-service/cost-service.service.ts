import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { CostServiceInterface } from '../../../common/interfaces/cost-daily.interface'
import { PrismaService } from '../../prisma/prisma.service'
import { Integration } from '../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CostSummaryByIntegrationType } from '../entities/cost-summary-by-integration.entity'
import { AssetCostCardViewByIntegrationInput } from '../dto/asset-cost-card-view-by-integration.dto'
import { DateRange } from '../../../common/entities/date-range.entity'
import DateUtil from '../../../utils/date.util'
import * as moment from 'moment'
import { COMPARISON_UNIT } from '../../../common/enums/utils.enum'
import { CloudProvider, Prisma } from '@prisma/client'
import { ErrorMessage } from '../../../common/constants/error-message.constant'
import { AssetCostCardViewByIntegration } from '../entities/asset-cost-card-view-by-integration.entity'
import { CurrencyUnit } from '../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { SecurityService } from '@modules/security/security.service'
import { CurrencyService } from '@modules/currency/currency.service'
import OCIUtils from '@utils/oci.utils'
import IntegrationUtils from '@utils/integration.utils'
import { CostAndUsageFactory } from '@modules/cost-and-usage/factory/cost-and-usage.factory'
import { COST_AND_USAGE_TABLE_MAPPING } from '@modules/cost-and-usage/constants/cost-and-usage.constant'
import StringUtils from '../../../utils/string.utils'
import { AliCloudCostService } from './alc/alc.service'
import { DatabricksCostService } from './databricks/databricks.service'
import AlcCostServiceTransform from '../../../common/transforms/alc/cost-service.transform'
import DatabricksCostServiceTransform from '../../../common/transforms/databricks/cost-service.transform'

@Injectable()
export class CostService {
  private logger = new Logger(CostService.name)
  constructor(
    readonly prisma: PrismaService,
    readonly securityService: SecurityService,
    readonly currencyService: CurrencyService,
    readonly aliCloudCostService: AliCloudCostService,
    readonly databricksCloudCostService: DatabricksCostService,
    private readonly costAndUsageFactory: CostAndUsageFactory,
  ) {}
  async fetchAll(integration: Integration): Promise<CostServiceInterface[]> {
    try {
      const { provider, isSyncHistorical, orgId, id } = integration

      switch (provider) {
        case CloudProvider.ALC: {
          const rawData = await this.aliCloudCostService.fetchAll(integration)
          return AlcCostServiceTransform(integration.id, rawData)
        }

        case CloudProvider.DATABRICKS: {
          const rawData = await this.databricksCloudCostService.fetchAll(
            integration,
          )
          return DatabricksCostServiceTransform(integration.id, rawData)
        }
        default:
          this.logger.warn(
            `Service cost is not supported for provider ${provider}`,
          )
          return []
      }
    } catch (e) {
      this.logger.warn(
        `Failed to fetch cost billing data for integration id ${integration.id}`,
      )
    }
  }

  async syncToDb(integration: Integration, costData: CostServiceInterface[]) {
    if (!costData.length) {
      return
    }
    const { id: integrationId } = integration

    const isSyncHistorical = integration?.isSyncHistorical
    const transactions = []

    if (isSyncHistorical) {
      transactions.push(
        this.prisma.costService.deleteMany({
          where: {
            integrationId,
          },
        }),
      )
    } else {
      const conditions = costData.map((cost) => ({
        date: cost.date,
        integrationId,
        serviceName: cost.serviceName,
        type: cost.type,
      }))
      transactions.push(
        this.prisma.costService.deleteMany({
          where: { OR: conditions },
        }),
      )
    }

    transactions.push(
      this.prisma.costService.createMany({
        data: costData as Prisma.CostServiceCreateManyInput[],
        skipDuplicates: true,
      }),
    )

    try {
      await this.prisma.$transaction(transactions)
    } catch (error) {
      this.logger.error(
        `Failed to sync cost service data to db for integration id ${integrationId}: ${error.message}`,
      )
      this.logger.error(error)
    }
  }

  async fetchAllAndSync(integration: Integration) {
    const costData = await this.fetchAll(integration)
    await this.syncToDb(integration, costData)
  }

  async getCostServiceSumaryByIntegrationId(
    orgId: number,
    input: AssetCostCardViewByIntegrationInput,
  ): Promise<AssetCostCardViewByIntegration[]> {
    const { period, integrationIds = [] } = input

    const currentPeriod: DateRange = {
      from: moment.utc(period.from).toDate(),
      to: moment.utc(period.to).toDate(),
    }
    const prevPeriod = DateUtil.getPrevDateRange(
      currentPeriod,
      COMPARISON_UNIT.PREVIOUS_MONTH,
    )

    const oracleServiceMapping = await OCIUtils.getSummaryCostServiceOracle(
      orgId,
      integrationIds,
      period,
      this.securityService,
      this.currencyService,
      this.prisma,
      this.logger,
    )

    const conditionByIntegrationIds = integrationIds.length
      ? Prisma.sql`AND i.id IN (${Prisma.join(integrationIds)})`
      : Prisma.empty

    const conditionByCurrentPeriod = Prisma.sql`
      date >= ${currentPeriod.from} 
        AND date < ${currentPeriod.to}
    `
    const conditionByPrevPeriod = Prisma.sql`
      date >= ${prevPeriod.from} 
        AND date < ${prevPeriod.to}
    `

    const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
    const query = Prisma.sql`
    SELECT 
        cs."serviceName",
        cs."skuId",
        i."provider",
        COALESCE(SUM(CASE 
            WHEN ${conditionByCurrentPeriod} 
              THEN cs."amountInUsd"
            ELSE 0 
        END), 0) AS "currentCost",
        COALESCE(SUM(CASE 
            WHEN ${conditionByPrevPeriod} 
              THEN cs."amountInUsd"
            ELSE 0 
        END), 0) AS "prevCost"
    FROM 
        cloud_provider_driver.cost_service cs 
    JOIN
        cloud_provider_driver.integration i ON cs."integrationId" = i.id
    ${orgQuery.join}
    WHERE 
        ${orgQuery.where}
        AND i."isDeleted" = false
        -- AND i.status = 'ACTIVE'
        ${conditionByIntegrationIds}
        AND (
          (${conditionByCurrentPeriod})
          OR
          (${conditionByPrevPeriod})
        )
    GROUP BY 
        i."provider", cs."serviceName", cs."skuId"
  `

    const res = await this.prisma
      .connectSlaveDB()
      .$queryRaw<CostSummaryByIntegrationType[]>(query)
      .catch((e) => {
        this.logger.warn(e)
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    const serviceMapping = res.map((item) => {
      const clickable = !!COST_AND_USAGE_TABLE_MAPPING[item.provider]
      return {
        category: item.skuId || item.serviceName,
        name: StringUtils.convertLowerCaseStringToCapitalized(item.serviceName),
        provider: item.provider,
        currentCost: item.currentCost,
        prevCost: item.prevCost,
        details: [],
        currencyUnit: CurrencyUnit.USD,
        clickable: clickable,
      } as AssetCostCardViewByIntegration
    })

    const serviceMappedData = oracleServiceMapping.concat(serviceMapping)

    return serviceMappedData
  }
}
