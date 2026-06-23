import { Logger } from '@nestjs/common'
import { CloudProvider } from '@prisma/client'
import { CostAndUsageLineItemColumn } from '../common/enums/cost-and-usage-lineitem-column.enum'
import {
  COST_AND_USAGE_COLUMN_MAPPING,
  COST_AND_USAGE_TABLE_MAPPING,
} from '../modules/cost-and-usage/constants/cost-and-usage.constant'
import { PrismaService } from '../modules/prisma/prisma.service'

namespace CurUtils {
  export const cleanCostAndUsageData = async (
    integrationId: number,
    provider: CloudProvider,
    prisma: PrismaService,
  ) => {
    const column =
      COST_AND_USAGE_COLUMN_MAPPING[provider][
        CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID
      ]
    const table = COST_AND_USAGE_TABLE_MAPPING[provider]
    const query = `DELETE FROM ${table} WHERE ${column} = ${integrationId}`
    await prisma
      .$queryRawUnsafe(query)
      .catch((e) => Logger.error(`Failed to clean cost and usage data: ${e}`))
  }
}

export default CurUtils
