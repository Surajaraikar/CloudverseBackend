export interface DatabricksRawUsageCostInterface {
  workspaceId: string
  orgId: number
  timestamp?: string
  dbus?: number
  machineHours?: number
  clusterOwnerUserName?: string
  tags: string

  // Calculated fields
  date: Date
  amountInUsd?: number
  amount?: number
  currencyUnit?: string

  // Additional fields
  pullFromIntegrationId: number
  clusterId: string
  region?: string
  serviceName?: string
  sku?: string
  clusterName?: string
  clusterNodeType?: string
}
