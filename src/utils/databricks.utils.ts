import { file } from 'jszip'
import {
  STORAGE_CONFIGURATION_NAME,
  CREDENTIAL_CONFIGURATION_NAME,
  CONFIG_CONFIGURATION_NAME,
} from '../common/constants/databricks.constant'
import AwsS3Utils from './aws.s3.utils'
import csv from 'csvtojson'
namespace DataBricksUtils {
  export const generateStorageConfigurationScript = (
    bucketName: string,
  ): string => {
    return `databricks account storage create --json \\ '{ "storage_configuration_name": "${STORAGE_CONFIGURATION_NAME}", "root_bucket_info": { "bucket_name": "${bucketName}" } }'`
  }

  export const generateCredentialConfigurationScript = (
    roleArn: string,
  ): string => {
    return `databricks account credentials create --json \\ '{ "credentials_name": "${CREDENTIAL_CONFIGURATION_NAME}", "aws_credentials": { "sts_role": { "role_arn": "${roleArn}" } } }'`
  }

  export const generateLogDeliveryConfigurationScript = (
    databricksCredentialId: string,
    databricksStorageConfigId: string,
    deliveryPathPrefix: string,
    deliveryStartTime: string,
  ): string => {
    return `databricks account log-delivery create --json \\ '{ "log_delivery_configuration": { "log_type": "BILLABLE_USAGE", "config_name": "${CONFIG_CONFIGURATION_NAME}", "output_format": "CSV", "credentials_id": "${databricksCredentialId}", "storage_configuration_id": "${databricksStorageConfigId}", "delivery_path_prefix": "${deliveryPathPrefix}", "delivery_start_time": "${deliveryStartTime}" } }'`
  }

  export const getWorkspaceIdFromS3 = async (
    prefix: string,
  ): Promise<string[]> => {
    const filenames = await AwsS3Utils.listFilesInFolder(
      process.env.DATABRICKS_S3_BUCKET_REGION,
      process.env.DATABRICKS_S3_BUCKET,
      buildBillablePathPrefix(prefix),
    )
    const workspaceIds = new Set<string>()
    // filename = workspaceId=2698869372067413-usageMonth=2024-02.csv
    filenames.forEach((filename) => {
      const workspaceId = filename.split('=')[1].split('-')[0]
      workspaceIds.add(workspaceId)
    })
    return Array.from(workspaceIds)
  }

  const buildBillablePathPrefix = (prefix: string): string => {
    return `${prefix}/billable-usage/csv/`
  }

  export const getDatabricksBillableUsage = async (
    prefix: string,
    workspaceId: string,
    date: string, // YYYY-MM
  ) => {
    const fileName = `workspaceId=${workspaceId}-usageMonth=${date}.csv`
    const stringData = await AwsS3Utils.readCsvFile(
      process.env.DATABRICKS_S3_BUCKET_REGION,
      process.env.DATABRICKS_S3_BUCKET,
      `${buildBillablePathPrefix(prefix)}${fileName}`,
    )
    return csv().fromString(stringData)
  }
}

export default DataBricksUtils
