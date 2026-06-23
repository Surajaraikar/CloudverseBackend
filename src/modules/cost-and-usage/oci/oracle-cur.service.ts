import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { DATE_FORMAT } from '@common/constants/time.constant'
import moment from 'moment'
import { CipherData } from '@common/types/cipher-credentials'
import { objectstorage } from 'oci-sdk'
import { SecurityService } from '@modules/security/security.service'
import { CloudProvider, CurrencyUnit, Prisma } from '@prisma/client'
import { promisify } from 'util'
import * as stream from 'stream'
import * as zlib from 'zlib'
import csv from 'csv-parser'
import { CurrencyService } from '@modules/currency/currency.service'
import OCIUtils from '@utils/oci.utils'
import { CostAndUsageBase } from '../base/cost-and-usage.base'
import { CheckConnectionToCurEntity } from '../entities/check-connection-to-cur.entity'

@Injectable()
export class OracleCostAndUsageService extends CostAndUsageBase<
  unknown,
  unknown,
  unknown
> {
  constructor(
    protected readonly prisma: PrismaService,
    private readonly securityService: SecurityService,
    private readonly currencyService: CurrencyService,
  ) {
    super(prisma, CloudProvider.ORACLE)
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

  // [ TEMPORARY FLOW ] This will be replace and move to Cloud Discovery V2 repository in the future.
  async getOracleCostAndUsage(integrationId: number) {
    try {
      // Decrypt Credentials
      const integration = await this.prisma.integration.findFirst({
        where: {
          id: integrationId,
          provider: CloudProvider.ORACLE,
          isDeleted: false,
        },
        select: {
          credentials: true,
          isSyncHistorical: true,
          id: true,
          orgId: true,
        },
      })

      if (!integration) {
        throw new BadRequestException('Integration not found')
      }

      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials as CipherData,
      )

      const { tenancyId, userId, region } = decryptedCredentials

      // Create an Object Storage client
      const objectStorageClient = new objectstorage.ObjectStorageClient({
        authenticationDetailsProvider: OCIUtils.getOCIProvider(
          tenancyId,
          userId,
          region,
        ),
      })

      // OCI Configuration
      const namespaceName = 'bling'
      const bucketName = tenancyId
      const isSyncHistorical = integration.isSyncHistorical

      // for syncHistorical

      const startDateToSyncHistorical = moment()
        .utc()
        .subtract(6, 'month')
        .startOf('day')
        .format(DATE_FORMAT.DATE)

      // for sync Daily

      let startDateToSyncDaily = moment()
        .utc()
        .subtract(3, 'day')
        .format(DATE_FORMAT.DATE)

      if (moment().utc().date() != 1) {
        startDateToSyncDaily = moment()
          .utc()
          .startOf('month')
          .format(DATE_FORMAT.DATE)
      }

      const endDate = moment().utc().format(DATE_FORMAT.DATE)

      const listObjectsRequest = {
        namespaceName,
        bucketName,
      }

      const listObjectsResponse = await objectStorageClient.listObjects(
        listObjectsRequest,
      )

      const objects = listObjectsResponse.listObjects.objects

      const reportsInRange = objects.filter((reportObject) => {
        const reportName = reportObject.name

        const dateMatch = reportName.match(
          /(FOCUS Reports\/\d{4}\/\d{2}\/\d{2}\/)/,
        )
        if (dateMatch) {
          const reportDate = moment(dateMatch[1], DATE_FORMAT.DATE)
          return reportDate.isBetween(
            isSyncHistorical ? startDateToSyncHistorical : startDateToSyncDaily,
            endDate,
            'days',
            '[]',
          )
        }
        return false
      })

      if (reportsInRange.length === 0) {
        this.logger.log('No reports found within the specified date range.')
        return
      }

      for (const reportObject of reportsInRange) {
        const objectName = reportObject.name

        const getObjectRequest = {
          namespaceName,
          bucketName,
          objectName,
        }
        const getObjectResponse = await objectStorageClient.getObject(
          getObjectRequest,
        )

        const pipeline = promisify(stream.pipeline)

        if (getObjectResponse.value instanceof stream.Readable) {
          const csvData = []
          await pipeline(
            getObjectResponse.value,
            zlib.createGunzip(),
            csv(),
            new stream.Writable({
              objectMode: true,
              write(chunk, _encoding, callback) {
                csvData.push(chunk)
                callback()
              },
            }),
          )
          const dataMapped = await this.formatDataToMatchDatabaseOracleSchema(
            csvData,
            integration.orgId,
            integration.id,
            objectName,
          )
          const conditions = dataMapped.map((record) => ({
            reportName: record.reportName,
            integrationId: record.integrationId,
          }))

          await this.prisma.$transaction([
            this.prisma.oracleCostAndUsage.deleteMany({
              where: { OR: conditions },
            }),
            this.prisma.oracleCostAndUsage.createMany({
              data: dataMapped,
              skipDuplicates: true,
            }),
          ])
          this.logger.log(`All data processed for ${objectName}`)
        } else {
          this.logger.warn(
            'Unexpected response value type, expected Readable stream.',
          )
        }
      }
    } catch (error) {
      this.logger.warn('Error downloading the reports:', error)
    }
  }

  parseValue(value: any): number | null {
    if (value === undefined) return null
    const parsed = parseFloat(value)
    return isNaN(parsed) ? 0 : parsed
  }

  async formatDataToMatchDatabaseOracleSchema(
    dataMapped: any[],
    orgId: number,
    integrationId: number,
    objectName: string,
  ): Promise<Prisma.OracleCostAndUsageCreateManyInput[]> {
    const formattedData: Prisma.OracleCostAndUsageCreateManyInput[] = []
    const dataFiltered = dataMapped.filter(
      (data) => data.BillingCurrency != null && data.BillingCurrency != '',
    )
    for (const item of dataFiltered) {
      const billedCost = this.parseValue(item.BilledCost)
      const billedCostInUsd = await this.currencyService.convertToUSD(
        billedCost,
        CurrencyUnit.SGD,
      )
      const data: Prisma.OracleCostAndUsageCreateManyInput = {
        reportName: objectName,
        orgId,
        integrationId: integrationId,
        availabilityZone: item.AvailabilityZone || null,
        billedCost: billedCost,
        billedCostInUsd: billedCostInUsd,
        billingAccountId: item.BillingAccountId || null,
        billingAccountName: item.BillingAccountName || null,
        billingCurrency: item.BillingCurrency,
        billingPeriodEnd: item.BillingPeriodEnd
          ? moment(item.BillingPeriodEnd).utc().toDate()
          : null,
        billingPeriodStart: item.BillingPeriodStart
          ? moment(item.BillingPeriodStart).utc().toDate()
          : null,
        chargeCategory: item.ChargeCategory || null,
        chargeDescription: item.ChargeDescription || null,
        chargeFrequency: item.ChargeFrequency || null,
        chargePeriodEnd: item.ChargePeriodEnd
          ? moment(item.ChargePeriodEnd).utc().toDate()
          : null,
        chargePeriodStart: item.ChargePeriodStart
          ? moment(item.ChargePeriodStart).utc().toDate()
          : null,
        chargeSubcategory: item.ChargeSubcategory || null,
        commitmentDiscountCategory: item.CommitmentDiscountCategory || null,
        commitmentDiscountId: item.CommitmentDiscountId || null,
        commitmentDiscountName: item.CommitmentDiscountName || null,
        commitmentDiscountType: item.CommitmentDiscountType || null,
        effectiveCost: this.parseValue(item.EffectiveCost),
        invoiceIssuer: item.InvoiceIssuer || null,
        listCost: this.parseValue(item.ListCost),
        listUnitPrice: this.parseValue(item.ListUnitPrice),
        pricingCategory: item.PricingCategory || null,
        pricingQuantity: this.parseValue(item.PricingQuantity),
        pricingUnit: item.PricingUnit || null,
        provider: item.Provider.toUpperCase() || null,
        publisher: item.Publisher || null,
        region: item.Region || null,
        resourceId: item.ResourceId || null,
        resourceName: item.ResourceName || null,
        resourceType: item.ResourceType || null,
        serviceCategory: item.ServiceCategory || null,
        serviceName: item.ServiceName || null,
        skuId: item.SkuId || null,
        skuPriceId: item.SkuPriceId || null,
        subAccountId: item.SubAccountId || null,
        subAccountName: item.SubAccountName || null,
        tags: item.Tags
          ? (JSON.parse(item.Tags) as Prisma.JsonValue)
          : Prisma.JsonNull,
        usageQuantity: this.parseValue(item.UsageQuantity),
        usageUnit: item.UsageUnit || null,
        ociReferenceNumber: item.oci_ReferenceNumber || null,
        ociCompartmentId: item.oci_CompartmentId || null,
        ociCompartmentName: item.oci_CompartmentName || null,
        ociOverageFlag: item.oci_OverageFlag || null,
        ociUnitPriceOverage: this.parseValue(item.oci_UnitPriceOverage),
        ociBilledQuantityOverage: this.parseValue(
          item.oci_BilledQuantityOverage,
        ),
        ociCostOverage: this.parseValue(item.oci_CostOverage),
        ociAttributedUsage: this.parseValue(item.oci_AttributedUsage),
        ociAttributedCost: this.parseValue(item.oci_AttributedCost),
        ociBackReferenceNumber: item.oci_BackReferenceNumber || null,
      }
      formattedData.push(data)
    }
    return formattedData
  }
}
