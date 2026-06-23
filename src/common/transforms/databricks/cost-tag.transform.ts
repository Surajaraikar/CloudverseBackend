import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { DatabricksRawUsageCostInterface } from '../../interfaces/databricks/databricks-raw-usage-cost.interface'
import { Prisma } from '@prisma/client'

export default function DatabricksCostTagTransform(
  integrationId: number,
  rawData: DatabricksRawUsageCostInterface[],
): Prisma.DatabricksCostAndUsageCreateManyInput[] {
  return rawData.map((cost) => {
    const {
      amount,
      amountInUsd,
      timestamp,
      currencyUnit,
      clusterId,
      tags,
      workspaceId,
      clusterName,
      clusterNodeType,
      region,
      sku,
      dbus,
      machineHours,
      clusterOwnerUserName,
      serviceName,
      orgId,
    } = cost
    return {
      orgId,
      pullFromIntegrationId: integrationId,
      integrationId,
      workspaceId,
      clusterId,
      clusterName,
      clusterNodeType,
      date: timestamp || new Date(),
      region,
      sku,
      tags: tags
        ? (JSON.parse(tags) as Prisma.InputJsonValue)
        : Prisma.JsonNull,
      dbus: Number(dbus),
      machineHours: Number(machineHours),
      clusterOwnerUserName,
      amount: amount || 0,
      amountInUsd: amountInUsd || 0,
      currencyUnit: currencyUnit || CurrencyUnit.USD,
      serviceName,
      usageUnit: 'Hours',
    } as Prisma.DatabricksCostAndUsageCreateManyInput
  })
}
