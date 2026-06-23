import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CostAndUsageBase } from '../base/cost-and-usage.base'
import { CloudProvider, Prisma } from '@prisma/client'
import { DateRange } from '../../../common/entities/date-range.entity'
import { CostAndUsageLineItemColumn } from '../../../common/enums/cost-and-usage-lineitem-column.enum'
import {
  COST_AND_USAGE_COLUMN_MAPPING,
  COST_AND_USAGE_TABLE_MAPPING,
} from '../constants/cost-and-usage.constant'
import ProductUtils from '../../../utils/product.utils'
import { AwsS3Utils, RedisCacheUtils } from '@utils'
import { ConfigureCurInput } from '../dto/configure-cur.input'
import { UpdateCurConfigInput } from '../dto/update-cur-config.input'
import { CACHE_LIST_INTEGRATIONS } from '@common/constants/redis-cache-key.constants'
import { RedisCacheService } from '../../redis-cache/redis-cache.service'
import { CurConfigDetailEntity } from '../entities/cur-config-detail.entity'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'

@Injectable()
export class AwsCostAndUsageService extends CostAndUsageBase<
  ConfigureCurInput,
  UpdateCurConfigInput,
  CurConfigDetailEntity
> {
  constructor(
    protected readonly prisma: PrismaService,
    private readonly redisCacheService: RedisCacheService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
  ) {
    super(prisma, CloudProvider.AWS)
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
            "${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.REGION
              ]
            }" as "regionCode",
            COALESCE("${
              COST_AND_USAGE_COLUMN_MAPPING[this.provider][
                CostAndUsageLineItemColumn.REGION_NAME
              ]
            }", "product_from_location") as "regionName",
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
            "regionName"
        )
        ON CONFLICT ("orgId", "provider", "regionCode") DO NOTHING
        `
    try {
      await this.prisma.$executeRawUnsafe(query)
    } catch (e) {
      this.logger.warn(`Error syncing region filter: ${e}`)
    }
  }

  getCurConfigUrl() {
    return `https://${process.env.DEFAULT_S3_CUR_BUCKET_REGION}.console.aws.amazon.com/console/home`
  }

  async checkConnectionToCur(integrationId: number) {
    try {
      const integration = await this.prisma.integration.findUnique({
        where: { id: integrationId },
      })

      if (!integration || !integration.curConfig) {
        throw new Error(`CUR integration ${integrationId}: missing cur config`)
      }

      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )

      const curObj = integration.curConfig as Prisma.JsonObject
      const isCompletedConfig =
        !!curObj.bucket_name && !!curObj.report_name && !!curObj.report_prefix

      if (!isCompletedConfig) {
        throw new Error(
          `CUR integration ${integrationId}: missing required fields (bucket name, report name, report prefix)`,
        )
      }

      const isSuccess = await this.checkCurFile({
        bucketName: curObj.bucket_name.toString(),
        reportPrefix: curObj.report_prefix.toString(),
        reportName: curObj.report_name.toString(),
        region:
          curObj.bucket_region?.toString() ||
          process.env.DEFAULT_S3_CUR_BUCKET_REGION,
        credentials,
      })

      if (!isSuccess) {
        throw new Error(
          `CUR integration ${integrationId}: failed to connect to CUR bucket`,
        )
      }

      return { isSuccess, message: 'CUR setup is complete' }
    } catch (error) {
      this.logger.error(
        `Error while checking Cur setup ${integrationId}: ${error}`,
      )
      return {
        isSuccess: false,
        message: error.message,
      }
    }
  }

  private async checkCurFile({
    bucketName,
    reportPrefix,
    reportName,
    region,
    credentials,
  }: {
    bucketName: string
    reportPrefix: string
    reportName: string
    region: string
    credentials: AwsCredentialsInterface
  }) {
    try {
      const isFolderExist = await AwsS3Utils.checkFolderIsExist(
        region,
        bucketName,
        reportPrefix,
        credentials,
      )
      if (!isFolderExist) {
        this.logger.warn(
          `Folder ${reportPrefix} not found in bucket ${bucketName}`,
        )
        return false
      }

      const files = await AwsS3Utils.listFilesInFolder(
        region,
        bucketName,
        reportPrefix,
        credentials,
      )
      if (!files.length) {
        this.logger.warn(
          `No files found in folder ${reportPrefix} of bucket ${bucketName}`,
        )
        return false
      }

      const reportFile = files.find((file) => file.includes(reportName))
      if (!reportFile) {
        this.logger.warn(
          `Report file ${reportName} not found in folder ${reportPrefix}`,
        )
        return false
      }

      this.logger.log(
        `Successfully connected to CUR: Found report file ${reportFile}`,
      )
      return true
    } catch (error) {
      this.logger.warn(`Error connecting to CUR: ${error}`)
    }
  }

  async configureCur(input: ConfigureCurInput) {
    const {
      integrationId,
      bucketName,
      bucketRegion,
      reportPrefix,
      reportName,
      curType,
    } = input

    try {
      const curConfigData = {
        bucket_name: bucketName,
        bucket_region: bucketRegion,
        report_prefix: reportPrefix,
        report_name: reportName,
        cur_type: curType,
      }

      const updatedIntegration = await this.prisma.integration.update({
        where: { id: integrationId },
        data: { curConfig: curConfigData },
      })
      const curObj = updatedIntegration?.curConfig as Prisma.JsonObject

      const subOrgIds = await this.prisma.subOrgAccountMapping.findMany({
        where: { integrationId: updatedIntegration.id },
        select: { orgId: true },
      })

      const parentOrgIntegrationKey = RedisCacheUtils.buildKey(
        CACHE_LIST_INTEGRATIONS,
        updatedIntegration.orgId,
        '*',
      )

      const clearCachePromises = []
      clearCachePromises.push(
        this.redisCacheService.mdel(parentOrgIntegrationKey),
      )
      for (const subOrg of subOrgIds) {
        const subOrgIntegrationKey = RedisCacheUtils.buildKey(
          CACHE_LIST_INTEGRATIONS,
          subOrg.orgId,
          '*',
        )
        clearCachePromises.push(
          this.redisCacheService.mdel(subOrgIntegrationKey),
        )
      }
      await Promise.allSettled(clearCachePromises)

      return {
        integrationId,
        bucketName: curObj?.bucket_name?.toString(),
        bucketRegion: curObj?.bucket_region?.toString(),
        reportPrefix: curObj?.report_prefix?.toString(),
        reportName: curObj?.report_name?.toString(),
        curType: curObj?.cur_type?.toString(),
      }
    } catch (error) {
      this.logger.error(
        `Error while configuring Cur integration ${integrationId}: ${error}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async updateCurConfig(input: UpdateCurConfigInput) {
    const {
      integrationId,
      bucketName,
      bucketRegion,
      reportPrefix,
      reportName,
      curType,
    } = input

    try {
      const existingIntegration = await this.prisma.integration.findUnique({
        where: { id: integrationId },
        select: { curConfig: true },
      })

      if (!existingIntegration) {
        throw new BadRequestException(
          `Integration with ID ${integrationId} not found.`,
        )
      }

      const existingCurConfig = existingIntegration.curConfig || {}

      const updatedCurConfig = {
        ...(existingCurConfig as Prisma.JsonObject),
        ...(bucketName && { bucket_name: bucketName }),
        ...(bucketRegion && { bucket_region: bucketRegion }),
        ...(reportPrefix && { report_prefix: reportPrefix }),
        ...(reportName && { report_name: reportName }),
        ...(curType && { cur_type: curType }),
      }

      const updatedIntegration = await this.prisma.integration.update({
        where: { id: integrationId },
        data: { curConfig: updatedCurConfig },
      })
      const curObj = updatedIntegration?.curConfig as Prisma.JsonObject

      const subOrgIds = await this.prisma.subOrgAccountMapping.findMany({
        where: { integrationId: updatedIntegration.id },
        select: { orgId: true },
      })

      const parentOrgIntegrationKey = RedisCacheUtils.buildKey(
        CACHE_LIST_INTEGRATIONS,
        updatedIntegration.orgId,
        '*',
      )

      const clearCachePromises = []
      clearCachePromises.push(
        this.redisCacheService.mdel(parentOrgIntegrationKey),
      )
      for (const subOrg of subOrgIds) {
        const subOrgIntegrationKey = RedisCacheUtils.buildKey(
          CACHE_LIST_INTEGRATIONS,
          subOrg.orgId,
          '*',
        )
        clearCachePromises.push(
          this.redisCacheService.mdel(subOrgIntegrationKey),
        )
      }
      await Promise.allSettled(clearCachePromises)

      return {
        integrationId,
        bucketName: curObj?.bucket_name?.toString(),
        bucketRegion: curObj?.bucket_region?.toString(),
        reportPrefix: curObj?.report_prefix?.toString(),
        reportName: curObj?.report_name?.toString(),
        curType: curObj?.cur_type?.toString(),
      }
    } catch (error) {
      this.logger.error(
        `Error while updating CUR configuration for integration ${integrationId}: ${error}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getCurConfigDetailById(integrationId: number) {
    try {
      const integration = await this.prisma.integration.findUnique({
        where: { id: integrationId },
        select: { curConfig: true },
      })

      if (!integration) {
        throw new Error(`Integration with ID ${integrationId} not found.`)
      }

      const curObj = integration?.curConfig as Prisma.JsonObject

      return {
        integrationId,
        bucketName: curObj?.bucket_name?.toString(),
        bucketRegion: curObj?.bucket_region?.toString(),
        reportPrefix: curObj?.report_prefix?.toString(),
        reportName: curObj?.report_name?.toString(),
        curType: curObj?.cur_type?.toString(),
      }
    } catch (error) {
      this.logger.error(
        `Error while getting the Cur configuration of integration ${integrationId}: ${error}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }
}
