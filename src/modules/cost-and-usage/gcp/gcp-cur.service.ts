import { Injectable } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CostAndUsageBase } from '../base/cost-and-usage.base'
import { CloudProvider, TagType } from '@prisma/client'
import { DateRange } from '../../../common/entities/date-range.entity'
import ProductUtils from '../../../utils/product.utils'
import {
  COST_AND_USAGE_COLUMN_MAPPING,
  COST_AND_USAGE_TABLE_MAPPING,
} from '../constants/cost-and-usage.constant'
import { CostAndUsageLineItemColumn } from '../../../common/enums/cost-and-usage-lineitem-column.enum'
import { CheckConnectionToCurEntity } from '../entities/check-connection-to-cur.entity'

@Injectable()
export class GcpCostAndUsageService extends CostAndUsageBase<
  unknown,
  unknown,
  unknown
> {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma, CloudProvider.GCP)
  }

  // TODO: Implement CUR config methods
  getCurConfigUrl() {
    return ''
  }

  async checkConnectionToCur(
    integrationId: number,
  ): Promise<CheckConnectionToCurEntity> {
    return {
      isSuccess: false,
      message: `Method checkConnectionToCur is not implemented for ${this.getProvider()}, integration ${integrationId}`,
    }
  }

  async configureCur(input: unknown): Promise<unknown> {
    throw new Error(
      `Method configureCur is not implemented for ${this.getProvider()}: ${input}`,
    )
  }

  async updateCurConfig(input: unknown): Promise<unknown> {
    throw new Error(
      `Method updateCurConfig is not implemented for ${this.getProvider()}: ${input}`,
    )
  }

  async getCurConfigDetailById(integrationId: number): Promise<unknown> {
    throw new Error(
      `Method getCurConfigDetailById is not implemented for ${this.getProvider()}, integration ${integrationId}`,
    )
  }

  async syncTags(orgId: number, integrationIds?: number[], period?: DateRange) {
    const periodFilter =
      period?.from && period?.to
        ? `${ProductUtils.getPeriodFilter(this.provider, period)}`
        : 'TRUE'
    const query = `
        INSERT into cloud_provider_driver.tag ("orgId", "pullFromIntegrationId", "key", "value", "type", "provider", "updatedAt")
        (
          SELECT
            "orgId" as "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }" as "pullFromIntegrationId",
            "key",
            COALESCE("value", '') as "value",
            '${TagType.LINE_ITEM}' as "type",
            '${this.provider}' as provider,
            NOW() as "updatedAt"
          FROM
            cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[this.provider]},
            jsonb_each_text(${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.TAGS
              ]
            })
          WHERE
          "orgId" = ${orgId}
          ${
            integrationIds?.length
              ? `AND "integrationId" in (${integrationIds.join(',')})`
              : ''
          }
          AND ${periodFilter}
          AND "${
            COST_AND_USAGE_COLUMN_MAPPING[this.provider][
              CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
            ]
          }" IS NOT NULL
        GROUP BY "orgId","key", "value", "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
          ]
        }"
        )
        ON CONFLICT ("orgId", "type", "provider", "key", "value") DO NOTHING
        `
    try {
      await this.prisma.$executeRawUnsafe(query)
    } catch (e) {
      this.logger.warn(`Error syncing region filter: ${e}`)
    }
  }
}
