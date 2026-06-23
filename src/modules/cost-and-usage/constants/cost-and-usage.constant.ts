import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { CloudProvider } from '@prisma/client'
import { CostAndUsageLineItemColumn } from '../../../common/enums/cost-and-usage-lineitem-column.enum'
import {
  CostAndUsageColumnMappingType,
  CostAndUsageConditionColumnMappingType,
} from '../dto/cost-and-usage-column'

// This is the mapping from the Database -> table name in the cost and usage line item in Database
// Add the name of the table in the database
export const COST_AND_USAGE_TABLE_MAPPING = {
  [CloudProvider.AWS]: 'aws_cost_and_usage',
  [CloudProvider.ORACLE]: 'oracle_cost_and_usage',
  [CloudProvider.DATABRICKS]: 'databricks_cost_and_usage',
  [CloudProvider.AZURE]: 'azure_cost_and_usage',
  [CloudProvider.GCP]: 'gcp_cost_and_usage',
}

// This is the mapping from the Database -> column name in the cost and usage line item in FE
// Add the name of the column in the database base on the provider
export const COST_AND_USAGE_COLUMN_MAPPING: CostAndUsageColumnMappingType = {
  [CloudProvider.AWS]: {
    [CostAndUsageLineItemColumn.ID]: 'identity_line_item_id',
    [CostAndUsageLineItemColumn.ACCOUNT_ID]: 'line_item_usage_account_id',
    [CostAndUsageLineItemColumn.RESOURCE_ID]: 'line_item_resource_id',
    [CostAndUsageLineItemColumn.RESOURCE_NAME]: 'line_item_resource_id',
    [CostAndUsageLineItemColumn.OPERATION]: 'line_item_operation',
    [CostAndUsageLineItemColumn.TYPE]: 'line_item_line_item_type',
    [CostAndUsageLineItemColumn.INTEGRATION_ID]: 'integrationId',
    // SERVICE
    [CostAndUsageLineItemColumn.SERVICE_NAME]: 'product_product_name',
    [CostAndUsageLineItemColumn.SERVICE_CODE]: 'line_item_product_code',
    // REGION
    [CostAndUsageLineItemColumn.REGION]: 'product_region',
    [CostAndUsageLineItemColumn.REGION_NAME]: 'product_location',
    // COST
    [CostAndUsageLineItemColumn.USAGE_AMOUNT]: 'line_item_usage_amount',
    [CostAndUsageLineItemColumn.USAGE_UNIT]: 'pricing_unit',
    [CostAndUsageLineItemColumn.RAW_COST]: 'line_item_unblended_cost',
    [CostAndUsageLineItemColumn.NET_UNBLENDED_COST]:
      'line_item_net_unblended_cost',
    [CostAndUsageLineItemColumn.CURRENCY]: 'line_item_currency_code',
    // DATE
    [CostAndUsageLineItemColumn.START_DATE]: 'line_item_usage_start_date',
    [CostAndUsageLineItemColumn.END_DATE]: 'line_item_usage_end_date',
    // TAGS
    [CostAndUsageLineItemColumn.TAGS]: 'resource_tags',
    // ADDITION FIELDS
    [CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID]:
      'pullFromIntegrationId',
    [CostAndUsageLineItemColumn.BILLING_ACCOUNT]: 'pullFromIntegrationId',
    [CostAndUsageLineItemColumn.RESOURCE_GROUP]: '',
  },
  // TODO: Need to update this mapping
  [CloudProvider.ORACLE]: {
    [CostAndUsageLineItemColumn.ID]: 'ociReferenceNumber',
    [CostAndUsageLineItemColumn.ACCOUNT_ID]: 'subAccountId',
    [CostAndUsageLineItemColumn.RESOURCE_ID]: 'resourceId',
    [CostAndUsageLineItemColumn.RESOURCE_NAME]: 'resourceId',
    [CostAndUsageLineItemColumn.OPERATION]: 'chargeDescription',
    [CostAndUsageLineItemColumn.TYPE]: 'chargeDescription',
    // SERVICE
    [CostAndUsageLineItemColumn.SERVICE_CODE]: 'serviceName',
    [CostAndUsageLineItemColumn.SERVICE_NAME]: 'serviceName',
    // REGION
    [CostAndUsageLineItemColumn.REGION]: 'region',
    [CostAndUsageLineItemColumn.INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.REGION_NAME]: 'region',
    // COST
    [CostAndUsageLineItemColumn.USAGE_AMOUNT]: 'usageQuantity',
    [CostAndUsageLineItemColumn.USAGE_UNIT]: 'usageUnit',
    [CostAndUsageLineItemColumn.RAW_COST]: 'billedCost',
    [CostAndUsageLineItemColumn.NET_UNBLENDED_COST]: 'billedCost',
    [CostAndUsageLineItemColumn.CURRENCY]: 'billingCurrency',
    // DATE
    [CostAndUsageLineItemColumn.START_DATE]: 'chargePeriodStart',
    [CostAndUsageLineItemColumn.END_DATE]: 'chargePeriodEnd',
    // TAGS
    [CostAndUsageLineItemColumn.TAGS]: 'tags',
    // ADDITION FIELDS
    [CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.BILLING_ACCOUNT]: 'integrationId',
    [CostAndUsageLineItemColumn.RESOURCE_GROUP]: 'ociCompartmentName',
  },
  [CloudProvider.DATABRICKS]: {
    [CostAndUsageLineItemColumn.ID]: 'id',
    [CostAndUsageLineItemColumn.ACCOUNT_ID]: 'workspaceId',
    [CostAndUsageLineItemColumn.RESOURCE_ID]: 'clusterId',
    [CostAndUsageLineItemColumn.RESOURCE_NAME]: 'clusterId',
    [CostAndUsageLineItemColumn.OPERATION]: 'operation',
    [CostAndUsageLineItemColumn.TYPE]: 'operation',
    // SERVICE
    [CostAndUsageLineItemColumn.SERVICE_CODE]: 'sku',
    [CostAndUsageLineItemColumn.SERVICE_NAME]: 'serviceName',
    // REGION
    [CostAndUsageLineItemColumn.REGION]: 'region',
    [CostAndUsageLineItemColumn.INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.REGION_NAME]: 'region',
    // COST
    [CostAndUsageLineItemColumn.USAGE_AMOUNT]: 'machineHours',
    [CostAndUsageLineItemColumn.USAGE_UNIT]: 'usageUnit',
    [CostAndUsageLineItemColumn.RAW_COST]: 'amountInUsd',
    [CostAndUsageLineItemColumn.NET_UNBLENDED_COST]: 'amountInUsd',
    [CostAndUsageLineItemColumn.CURRENCY]: 'currencyUnit',
    // DATE
    [CostAndUsageLineItemColumn.START_DATE]: 'date',
    [CostAndUsageLineItemColumn.END_DATE]: 'date',
    // TAGS
    [CostAndUsageLineItemColumn.TAGS]: 'tags',
    // ADDITION FIELDS
    [CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.BILLING_ACCOUNT]: 'integrationId',
    [CostAndUsageLineItemColumn.RESOURCE_GROUP]: '',
  },
  [CloudProvider.AZURE]: {
    [CostAndUsageLineItemColumn.ID]: 'id',
    [CostAndUsageLineItemColumn.ACCOUNT_ID]: 'subscriptionId',
    [CostAndUsageLineItemColumn.RESOURCE_ID]: 'resourceId',
    [CostAndUsageLineItemColumn.RESOURCE_NAME]: 'resourceName',
    [CostAndUsageLineItemColumn.OPERATION]: 'productName',
    [CostAndUsageLineItemColumn.TYPE]: 'chargeType',
    // SERVICE
    [CostAndUsageLineItemColumn.SERVICE_CODE]: 'meterCategory',
    [CostAndUsageLineItemColumn.SERVICE_NAME]: 'meterCategory',
    // REGION
    [CostAndUsageLineItemColumn.REGION]: 'resourceLocation',
    [CostAndUsageLineItemColumn.REGION_NAME]: 'resourceLocation',
    // COST
    [CostAndUsageLineItemColumn.USAGE_AMOUNT]: 'quantity',
    [CostAndUsageLineItemColumn.USAGE_UNIT]: 'unitOfMeasure',
    [CostAndUsageLineItemColumn.RAW_COST]: 'costInBillingCurrency',
    [CostAndUsageLineItemColumn.NET_UNBLENDED_COST]: 'costInBillingCurrency',
    [CostAndUsageLineItemColumn.CURRENCY]: 'billingCurrencyCode',
    // DATE
    [CostAndUsageLineItemColumn.START_DATE]: 'date',
    [CostAndUsageLineItemColumn.END_DATE]: 'date',
    // TAGS
    [CostAndUsageLineItemColumn.TAGS]: 'tags',
    // ADDITION FIELDS
    [CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.BILLING_ACCOUNT]: 'integrationId',
    [CostAndUsageLineItemColumn.INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.RESOURCE_GROUP]: 'resourceGroup',
  },
  [CloudProvider.GCP]: {
    [CostAndUsageLineItemColumn.ID]: 'id',
    [CostAndUsageLineItemColumn.ACCOUNT_ID]: 'projectId',
    [CostAndUsageLineItemColumn.RESOURCE_ID]: 'resourceId',
    [CostAndUsageLineItemColumn.RESOURCE_NAME]: 'resourceName',
    [CostAndUsageLineItemColumn.OPERATION]: 'skuDescription',
    [CostAndUsageLineItemColumn.TYPE]: 'costType',
    // SERVICE
    [CostAndUsageLineItemColumn.SERVICE_CODE]: 'serviceId',
    [CostAndUsageLineItemColumn.SERVICE_NAME]: 'serviceDescription',
    // REGION
    [CostAndUsageLineItemColumn.REGION]: 'region',
    [CostAndUsageLineItemColumn.REGION_NAME]: 'region',
    // COST
    [CostAndUsageLineItemColumn.USAGE_AMOUNT]: 'usageAmount',
    [CostAndUsageLineItemColumn.USAGE_UNIT]: 'usageUnit',
    [CostAndUsageLineItemColumn.RAW_COST]: 'cost',
    [CostAndUsageLineItemColumn.NET_UNBLENDED_COST]: 'cost',
    [CostAndUsageLineItemColumn.CURRENCY]: 'currency',
    // DATE
    [CostAndUsageLineItemColumn.START_DATE]: 'usageStartTime',
    [CostAndUsageLineItemColumn.END_DATE]: 'usageEndTime',
    // TAGS
    [CostAndUsageLineItemColumn.TAGS]: 'tags',
    // ADDITION FIELDS
    [CostAndUsageLineItemColumn.PULL_FROM_INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.BILLING_ACCOUNT]: 'integrationId',
    [CostAndUsageLineItemColumn.INTEGRATION_ID]: 'integrationId',
    [CostAndUsageLineItemColumn.RESOURCE_GROUP]: '',
  },
}

// This is the mapping from the rules -> column name in the cost and usage line item in Database
export const COST_AND_USAGE_CONDITION_COLUMN_MAPPING: CostAndUsageConditionColumnMappingType =
  {
    [CloudProvider.AWS]: {
      [ScopeTypeEnum.ID]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AWS][
          CostAndUsageLineItemColumn.ID
        ],
      [ScopeTypeEnum.PROVIDER]: 'provider',
      [ScopeTypeEnum.ACCOUNT]: 'integrationId',
      [ScopeTypeEnum.TAG]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AWS][
          CostAndUsageLineItemColumn.TAGS
        ],
      [ScopeTypeEnum.REGION]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AWS][
          CostAndUsageLineItemColumn.REGION
        ],
      [ScopeTypeEnum.DATE]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AWS][
          CostAndUsageLineItemColumn.START_DATE
        ],
      [ScopeTypeEnum.BILLING_ACCOUNT]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AWS][
          CostAndUsageLineItemColumn.BILLING_ACCOUNT
        ],
      [ScopeTypeEnum.CATEGORY]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AWS][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ],
    },
    [CloudProvider.ORACLE]: {
      [ScopeTypeEnum.ID]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
          CostAndUsageLineItemColumn.ID
        ],
      [ScopeTypeEnum.PROVIDER]: 'provider',
      [ScopeTypeEnum.ACCOUNT]: 'integrationId',
      [ScopeTypeEnum.TAG]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
          CostAndUsageLineItemColumn.TAGS
        ],
      [ScopeTypeEnum.REGION]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
          CostAndUsageLineItemColumn.REGION
        ],
      [ScopeTypeEnum.DATE]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
          CostAndUsageLineItemColumn.START_DATE
        ],
      [ScopeTypeEnum.BILLING_ACCOUNT]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
          CostAndUsageLineItemColumn.BILLING_ACCOUNT
        ],
      [ScopeTypeEnum.CATEGORY]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ],
      [ScopeTypeEnum.RESOURCE_GROUP]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
          CostAndUsageLineItemColumn.RESOURCE_GROUP
        ],
    },
    [CloudProvider.DATABRICKS]: {
      [ScopeTypeEnum.ID]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.DATABRICKS][
          CostAndUsageLineItemColumn.ID
        ],
      [ScopeTypeEnum.PROVIDER]: 'provider',
      [ScopeTypeEnum.ACCOUNT]: 'integrationId',
      [ScopeTypeEnum.TAG]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.DATABRICKS][
          CostAndUsageLineItemColumn.TAGS
        ],
      [ScopeTypeEnum.REGION]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.DATABRICKS][
          CostAndUsageLineItemColumn.REGION
        ],
      [ScopeTypeEnum.DATE]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.DATABRICKS][
          CostAndUsageLineItemColumn.START_DATE
        ],
      [ScopeTypeEnum.BILLING_ACCOUNT]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.DATABRICKS][
          CostAndUsageLineItemColumn.BILLING_ACCOUNT
        ],
      [ScopeTypeEnum.CATEGORY]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.DATABRICKS][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ],
    },
    [CloudProvider.AZURE]: {
      [ScopeTypeEnum.ID]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
          CostAndUsageLineItemColumn.ID
        ],
      [ScopeTypeEnum.PROVIDER]: 'provider',
      [ScopeTypeEnum.ACCOUNT]: 'integrationId',
      [ScopeTypeEnum.TAG]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
          CostAndUsageLineItemColumn.TAGS
        ],
      [ScopeTypeEnum.REGION]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
          CostAndUsageLineItemColumn.REGION
        ],
      [ScopeTypeEnum.DATE]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
          CostAndUsageLineItemColumn.START_DATE
        ],
      [ScopeTypeEnum.BILLING_ACCOUNT]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
          CostAndUsageLineItemColumn.BILLING_ACCOUNT
        ],
      [ScopeTypeEnum.CATEGORY]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ],
      [ScopeTypeEnum.RESOURCE_GROUP]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
          CostAndUsageLineItemColumn.RESOURCE_GROUP
        ],
    },
    [CloudProvider.GCP]: {
      [ScopeTypeEnum.ID]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.GCP][
          CostAndUsageLineItemColumn.ID
        ],
      [ScopeTypeEnum.PROVIDER]: 'provider',
      [ScopeTypeEnum.ACCOUNT]: 'integrationId',
      [ScopeTypeEnum.TAG]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.GCP][
          CostAndUsageLineItemColumn.TAGS
        ],
      [ScopeTypeEnum.REGION]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.GCP][
          CostAndUsageLineItemColumn.REGION
        ],
      [ScopeTypeEnum.DATE]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.GCP][
          CostAndUsageLineItemColumn.START_DATE
        ],
      [ScopeTypeEnum.BILLING_ACCOUNT]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.GCP][
          CostAndUsageLineItemColumn.BILLING_ACCOUNT
        ],
      [ScopeTypeEnum.CATEGORY]:
        COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.GCP][
          CostAndUsageLineItemColumn.SERVICE_CODE
        ],
    },
  }

export const COST_AND_USAGE_CONDITION_COLUMN_INSENSITIVE = {
  [CloudProvider.AZURE]: [
    COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
      CostAndUsageLineItemColumn.RESOURCE_GROUP
    ],
    COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
      CostAndUsageLineItemColumn.REGION_NAME
    ],
    COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.AZURE][
      CostAndUsageLineItemColumn.REGION
    ],
  ],
  [CloudProvider.ORACLE]: [
    COST_AND_USAGE_COLUMN_MAPPING[CloudProvider.ORACLE][
      CostAndUsageLineItemColumn.RESOURCE_GROUP
    ],
  ],
}
