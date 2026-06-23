import { Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CloudProvider, TagType } from '@prisma/client'
import {
  COST_AND_USAGE_COLUMN_MAPPING,
  COST_AND_USAGE_TABLE_MAPPING,
} from '../constants/cost-and-usage.constant'
import { CostAndUsageLineItemColumn } from '../../../common/enums/cost-and-usage-lineitem-column.enum'
import ProductUtils from '../../../utils/product.utils'
import {
  LineItemFilter,
  LineItemOrderBy,
} from '../dto/find-many-line-item-input'
import PrismaUtils from '../../../utils/prisma'
import { ScopeOperatorEnum } from '../../../common/enums/scope-operator.enum'
import { PerspectiveRulesInput } from '../dto/perspective-rules-input'
import { ScopeFilterType } from '../../../common/types/scope-filter'
import StringUtils from '../../../utils/string.utils'
import { DateRange } from '../../../common/entities/date-range.entity'
import { CheckConnectionToCurEntity } from '../entities/check-connection-to-cur.entity'

export abstract class CostAndUsageBase<
  // This is the generic type of input cur configuration of the providers
  TConfigureCurParams,
  TUpdateCurConfigParams,
  TCurConfigDetailEntity,
> {
  // logger
  protected logger = new Logger(this.constructor.name)

  // add enum for  provider
  private readonly ApiType = {
    BY_ACCOUNT: 'BY_ACCOUNT',
    BY_SERVICE: 'BY_SERVICE',
  }

  constructor(
    protected readonly prisma: PrismaService,
    protected provider: CloudProvider,
  ) {}

  abstract getCurConfigUrl(): string

  abstract checkConnectionToCur(
    integrationId: number,
  ): Promise<CheckConnectionToCurEntity>

  abstract configureCur(
    input: TConfigureCurParams,
  ): Promise<TCurConfigDetailEntity>

  abstract updateCurConfig(
    input: TUpdateCurConfigParams,
  ): Promise<TCurConfigDetailEntity>

  abstract getCurConfigDetailById(
    integrationId: number,
  ): Promise<TCurConfigDetailEntity>

  getProvider(): CloudProvider {
    return this.provider
  }

  // This function will build the select for the specific provider
  providerLineItemSelect(): string {
    return `SELECT
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.ID
        ]
      }"::TEXT AS id,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.ACCOUNT_ID
        ]
      }" AS account_id,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.RESOURCE_ID
        ]
      }" AS resource_id,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.SERVICE_NAME
        ]
      }" AS service_name,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.OPERATION
        ]
      }" AS operation,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.TYPE
        ]
      }" AS type,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.REGION
        ]
      }" AS region,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.USAGE_AMOUNT
        ]
      }" AS usage_amount,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.USAGE_UNIT
        ]
      }" AS usage_unit,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.RAW_COST
        ]
      }" AS raw_cost,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.NET_UNBLENDED_COST
        ]
      }" AS net_unblended_cost,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.CURRENCY
        ]
      }" AS currency,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.START_DATE
        ]
      }" AS start_date,
      "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.END_DATE
        ]
      }" AS end_date
      FROM cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[this.provider]}`
  }

  // This function will build the where clause for the specific provider
  // base on the input and the perspective filter rules
  async providerLineItemWhere(
    orgId: number,
    input: PerspectiveRulesInput,
    perspectiveFilterRules: ScopeFilterType[],
    apiType?: string,
    filterIntegrationIds?: number[],
  ): Promise<string> {
    const { filter, order, period } = input

    const periodFilter = ProductUtils.getPeriodFilter(this.provider, period)
    const customFilter = await this.providerCustomFilter(
      filter,
      apiType,
      filterIntegrationIds,
    )

    const orderBy = order ? this.buildOrderBy(order) : ''

    const perspectiveFilter = await ProductUtils.buildCostAndUsageFilterByRules(
      this.provider,
      perspectiveFilterRules,
      this.prisma,
    )

    // TODO: Check if we need to check integration is deleted
    return `
      WHERE
        "orgId" = ${orgId}
        AND ${periodFilter}
        AND ${perspectiveFilter}
        AND ${customFilter}
      ${orderBy}
      `
  }

  async providerCustomFilter(
    filter: LineItemFilter,
    apiType?: string,
    filterIntegrationIds?: number[],
  ): Promise<string> {
    let customFilter = `TRUE`

    // If no filter is provided, return TRUE
    // Since our conditions is always AND, we can return TRUE
    if (!filter || !Object.keys(filter).length) {
      return customFilter
    }

    // If filter is provided, build the filter
    if (filter.currency) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.CURRENCY
        ],
        ScopeOperatorEnum.IS_IN,
        filter.currency,
      )}`
    }
    if (filter.type) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.TYPE
        ],
        ScopeOperatorEnum.IS_IN,
        filter.type,
      )}`
    }
    if (filter.operation) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.OPERATION
        ],
        ScopeOperatorEnum.IS_IN,
        filter.operation,
      )}`
    }
    if (filter.category) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ],
        ScopeOperatorEnum.IS_IN,
        filter.category,
      )}`
    }
    if (filter.accountIds) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.INTEGRATION_ID
        ],
        ScopeOperatorEnum.IS_IN,
        filter.accountIds,
      )}`
    }
    if (filter.region) {
      customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.REGION
        ],
        ScopeOperatorEnum.IS_IN,
        filter.region,
      )}`
    }
    if (filter.tags) {
      try {
        const tags = await this.prisma.tag.findMany({
          where: {
            id: {
              in: filter.tags,
            },
          },
          select: {
            key: true,
            value: true,
          },
        })

        const tagQuery = tags.map((tag) => {
          return `${
            COST_AND_USAGE_COLUMN_MAPPING[this.provider][
              CostAndUsageLineItemColumn.TAGS
            ]
          } ->> '${tag.key}' = '${tag.value}'`
        })
        customFilter += ` AND (${tagQuery.join(' OR ')})`
      } catch (e) {
        this.logger.warn(`Failed to generate raw tag filter line items: ${e}`)
      }
    }
    if (filter.search) {
      if (apiType === this.ApiType.BY_ACCOUNT) {
        customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
          ],
          ScopeOperatorEnum.IS_IN,
          filterIntegrationIds,
        )}`
      } else {
        customFilter += ` AND ${PrismaUtils.buildCostAndUsageFilterRawQuery(
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ],
          ScopeOperatorEnum.CONTAINS,
          [filter.search],
        )}`
      }
    }

    // TODO: Need to work on search
    if (filter.search) {
      customFilter += `
       AND ("${
         COST_AND_USAGE_COLUMN_MAPPING[this.provider][
           CostAndUsageLineItemColumn.REGION
         ]
       }" ILIKE '%${filter.search}%'
      OR "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.SERVICE_NAME
        ]
      }" ILIKE '%${filter.search}%'
      OR "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.RESOURCE_ID
        ]
      }" ILIKE '%${filter.search}%')
      OR "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.ACCOUNT_ID
        ]
      }" ILIKE '%${filter.search}%')
      `
    }
    return customFilter
  }

  buildOrderBy(order?: LineItemOrderBy): string {
    const objectKeyOrder = Object.keys(order)
    if (!objectKeyOrder.length) {
      return `ORDER BY start_date DESC`
    } else {
      // TODO: Check if we need to support multiple order by
      // Multiple order by is very slow
      const orderBy = objectKeyOrder.map((key) => {
        return `${StringUtils.convertCamelToSnakeCase(key)} ${order[key]}`
      })
      return `ORDER BY ${orderBy.join(', ')}`
    }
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
            "value",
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
          AND ${this.additionalTagFilterQuery(this.provider as CloudProvider)}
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
  async syncRegions(
    orgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ) {
    const periodFilter =
      period?.from && period?.to
        ? `${ProductUtils.getPeriodFilter(this.provider, period)}`
        : 'TRUE'
    // Easier to debug if logging this query
    const query = `
        INSERT into cloud_provider_driver.filter_region ("orgId", "pullFromIntegrationId", "regionCode", "regionName", "provider", "updatedAt")
        (
          SELECT
            "orgId" as "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }" as "pullFromIntegrationId",
            LOWER("${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.REGION
              ]
            }") as "regionCode",
            LOWER("${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.REGION_NAME
              ]
            }") as "regionName",
            '${this.provider}' as provider,
            NOW() as "updatedAt"
          FROM
            cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[this.provider]}
          WHERE
          "orgId" = ${orgId}
          ${
            integrationIds?.length
              ? `AND "integrationId" in (${integrationIds.join(',')})`
              : ''
          }
          AND "${
            COST_AND_USAGE_COLUMN_MAPPING[this.provider][
              CostAndUsageLineItemColumn.REGION_NAME
            ]
          }" != ''
          AND ${periodFilter}
          AND "${
            COST_AND_USAGE_COLUMN_MAPPING[this.provider][
              CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
            ]
          }" IS NOT NULL
          GROUP BY "orgId",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
              ]
            }",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.REGION
              ]
            }",
            "${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.REGION_NAME
              ]
            }"
        )
        ON CONFLICT ("orgId", "provider", "regionCode") DO NOTHING
        `
    try {
      await this.prisma.$executeRawUnsafe(query)
    } catch (e) {
      this.logger.warn(`Error syncing region filter: ${e}`)
    }
  }
  async syncServices(
    orgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ) {
    // Period filter
    const periodFilter =
      period?.from && period?.to
        ? `${ProductUtils.getPeriodFilter(this.provider, period)}`
        : 'TRUE'

    // Easier to debug if logging this query
    const query = `
    INSERT into cloud_provider_driver.filter_service ("orgId", "pullFromIntegrationId", "serviceCode", "serviceName", "provider", "updatedAt")
    (
      SELECT
        "orgId" as "orgId",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
          ]
        }" as "pullFromIntegrationId",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.SERVICE_CODE
          ]
        }" as "serviceCode",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ]
        }" as "serviceName",
        '${this.provider}' as provider,
        NOW() as "updatedAt"
      FROM
        cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[this.provider]}
      WHERE
      "orgId" = ${orgId}
      ${
        integrationIds?.length
          ? `AND "integrationId" in (${integrationIds.join(',')})`
          : ''
      }
      AND "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ]
      }" != ''
      AND "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.SERVICE_NAME
        ]
      }" != ''
      AND ${periodFilter}
      AND "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
        ]
      }" IS NOT NULL
      GROUP BY "orgId",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
          ]
        }",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.SERVICE_CODE
          ]
        }",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ]
        }"
    )
    ON CONFLICT ("orgId", "serviceCode", "provider")
    DO NOTHING
    `
    try {
      await this.prisma.$executeRawUnsafe(query)
    } catch (e) {
      this.logger.warn(`Error syncing region filter: ${e}`)
    }
  }
  async syncResourceGroups(
    orgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ) {
    // Period filter
    const periodFilter =
      period && period.from && period.to
        ? `${ProductUtils.getPeriodFilter(this.provider, period)}`
        : 'TRUE'

    // Easier to debug if logging this query
    const query = `
    INSERT into cloud_provider_driver.resource_group ("orgId", "pullFromIntegrationId", "resourceGroupCode", "resourceGroupName", "provider", "updatedAt")
    (
      SELECT
        "orgId" as "orgId",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
          ]
        }" as "pullFromIntegrationId",
        LOWER("${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.RESOURCE_GROUP
          ]
        }") as "resourceGroupCode",
        LOWER("${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.RESOURCE_GROUP
          ]
        }") as "resourceGroupName",
        '${this.provider}'::"CloudProvider" as provider,
        NOW() as "updatedAt"
      FROM
        cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[this.provider]}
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
    GROUP BY "orgId","resourceGroupCode", "provider", "${
      COST_AND_USAGE_COLUMN_MAPPING[this.provider][
        CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
      ]
    }"
    )
    ON CONFLICT ("orgId", "resourceGroupCode", "provider") DO NOTHING
    `
    try {
      await this.prisma.$executeRawUnsafe(query)
    } catch (e) {
      this.logger.warn(`Error syncing resource group filter: ${e}`)
    }
  }
  async syncCostServices(
    orgId: number,
    integrationIds?: number[],
    period?: DateRange,
  ) {
    // Period filter
    const periodFilter =
      period && period.from && period.to
        ? `${ProductUtils.getPeriodFilter(this.provider, period)}`
        : 'TRUE'

    const ALLOW_NULL = false

    const query = `
    INSERT into cloud_provider_driver.cost_service (
      "integrationId",
      "serviceName",
      "date",
      "amount",
      "amountInUsd",
      "currencyUnit",
      "updatedAt",
      "skuId")
    (
      SELECT
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.INTEGRATION_ID
          ]
        }" as "integrationId",
        LOWER("${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.SERVICE_NAME
          ]
        }") as "serviceName",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.START_DATE
          ]
        }" as "date",
        SUM("${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.RAW_COST
          ]
        }") as "amount",
        CASE
          WHEN "${
            COST_AND_USAGE_COLUMN_MAPPING[this.provider][
              CostAndUsageLineItemColumn.CURRENCY
            ]
          }" = 'USD' THEN
            SUM("${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.RAW_COST
              ]
            }")
          ELSE
            COALESCE(cloud_provider_driver.safe_devide(
                CAST(SUM("${
                  COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                    CostAndUsageLineItemColumn.RAW_COST
                  ]
                }") AS NUMERIC),
                (SELECT CAST(exchange_rate AS NUMERIC)
                 FROM bill_ops.exchange_rate er
                 WHERE CAST(er.date AS DATE) = CAST(${
                   COST_AND_USAGE_TABLE_MAPPING[this.provider]
                 }."${
      COST_AND_USAGE_COLUMN_MAPPING[this.provider][
        CostAndUsageLineItemColumn.START_DATE
      ]
    }" AS DATE)
                   AND er.currency_code = "${
                     COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                       CostAndUsageLineItemColumn.CURRENCY
                     ]
                   }"),
                ${ALLOW_NULL}
            ), 0)
          END AS "amountInUsd",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.CURRENCY
          ]
        }" as "currencyUnit",
        NOW() as "updatedAt",
        "${
          COST_AND_USAGE_COLUMN_MAPPING[this.provider][
            CostAndUsageLineItemColumn.SERVICE_CODE
          ]
        }" as "skuId"
      FROM
        cloud_provider_driver.${COST_AND_USAGE_TABLE_MAPPING[this.provider]}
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
      AND "${
        COST_AND_USAGE_COLUMN_MAPPING[this.provider][
          CostAndUsageLineItemColumn.SERVICE_NAME
        ]
      }" IS NOT NULL
      ${ProductUtils.buildSpecificProviderRawCostCondition(this.provider)}
    GROUP BY "${
      COST_AND_USAGE_COLUMN_MAPPING[this.provider][
        CostAndUsageLineItemColumn.SERVICE_NAME
      ]
    }","${
      COST_AND_USAGE_COLUMN_MAPPING[this.provider][
        CostAndUsageLineItemColumn.SERVICE_CODE
      ]
    }", "date", "${
      COST_AND_USAGE_COLUMN_MAPPING[this.provider][
        CostAndUsageLineItemColumn.CURRENCY
      ]
    }", "${
      COST_AND_USAGE_COLUMN_MAPPING[this.provider][
        CostAndUsageLineItemColumn.INTEGRATION_ID
      ]
    }"
    ) ON CONFLICT ("integrationId", "date", "skuId") DO UPDATE SET
      "amount" = EXCLUDED."amount",
      "amountInUsd" = EXCLUDED."amountInUsd",
      "currencyUnit" = EXCLUDED."currencyUnit",
      "updatedAt" = EXCLUDED."updatedAt"
    `

    try {
      await this.prisma.$executeRawUnsafe(query)
    } catch (e) {
      this.logger.warn(`Error syncing resource group filter: ${e}`)
    }
  }

  private additionalTagFilterQuery(provider: CloudProvider): string {
    switch (provider) {
      case CloudProvider.ORACLE: {
        return `"value" != ''`
      }
      default: {
        return 'TRUE'
      }
    }
  }
}
