import { ErrorMessage } from '@common/constants/error-message.constant'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { PaginationUtils } from '@common/pagination/pagination.utils'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { SortOrder } from '@generated/prisma-nestjs-graphql/prisma/sort-order.enum'
import { HelperService } from '@modules/helper/helper.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common'
import { Prisma } from '@prisma/client'
import {
  AwsEc2OperatingSystems,
  AwsRdsDatabaseEngine,
  AwsRegionMapping,
  AzureVmPaymentTypes,
  COMPUTE_NETWORKING,
  COMPUTE_NETWORKING_LABELS,
  COMPUTE_STORAGE,
  COMPUTE_STORAGE_LABELS,
  COMPUTE_VIRTUALIZATION_PERFORMANCE,
  COMPUTE_VIRTUALIZATION_PERFORMANCE_LABELS,
  EC2_ACCELERATORS,
  EC2_ACCELERATORS_LABELS,
  EC2_EBS,
  EC2_EBS_LABELS,
  EC2_NETWORKING,
  EC2_NETWORKING_LABELS,
  RDS_EBS,
  RDS_EBS_LABELS,
  RDS_INSTANCE_STORAGE,
  RDS_INSTANCE_STORAGE_LABELS,
  RDS_NETWORKING,
  RDS_NETWORKING_LABELS,
  GcpComputeOperatingSystems,
  GcpRegionMapping,
  GCP_COMPUTE,
  GCP_COMPUTE_LABELS,
  INSTANCE_BASIC_LABELS,
  VM_BASIC_LABELS,
  VM_NETWORKING,
  VM_NETWORKING_LABELS,
  VM_PERFORMANCE,
  VM_PERFORMANCE_LABELS,
  VM_STORAGE,
  VM_STORAGE_LABELS,
  AwsRdsDeploymentOption,
} from './constants/sku-analysis.constant'
import {
  SkuAwsEc2DetailsDto,
  SkuAwsRdsDetailsDto,
  SkuAzureVmDetailsDto,
  SkuGcpComputeDetailsDto,
} from './dto/sku-analysis-details.dto'
import { SkuAnalysisOverviewDto } from './dto/sku-analysis-overview.dto'
import {
  SkuAwsEc2ComparePricesByRegionDto,
  SkuAwsRdsComparePricesByRegionDto,
  SkuAzureVmComparePricesByRegionDto,
  SkuGcpComputeComparePricesByRegionDto,
} from './dto/sku-compare-prices-by-region.dto'
import {
  SkuAwsEc2CompareSavingsOptionsDto,
  SkuAwsRdsCompareSavingsOptionsDto,
  SkuAzureVmCompareSavingsOptionsDto,
  SkuGcpComputeCompareSavingsOptionsDto,
} from './dto/sku-compare-savings-options.dto'
import {
  SkuAwsEc2FindBetterAlternativesDto,
  SkuAzureVmFindBetterAlternativesDto,
  SkuGcpComputeFindBetterAlternativesDto,
} from './dto/sku-find-better-alternatives.dto'
import {
  SkuAwsEc2PlatformChangesDto,
  SkuAwsRdsPlatformChangesDto,
  SkuAzureVmPlatformChangesDto,
  SkuGcpComputePlatformChangesDto,
} from './dto/sku-platform-changes.dto'
import {
  SkuAwsEc2ProviderChangesDto,
  SkuAwsRdsProviderChangesDto,
  SkuAzureVmProviderChangesDto,
  SkuGcpComputeProviderChangesDto,
} from './dto/sku-provider-changes.dto'
import { SkuRecommendationCardsDto } from './dto/sku-recommendation-cards.dto'
import {
  SkuAwsEc2RegionChangesDto,
  SkuAwsRdsRegionChangesDto,
  SkuAzureVmRegionChangesDto,
  SkuGcpComputeRegionChangesDto,
} from './dto/sku-region-changes.dto'
import { SkuExplorerDto } from './dto/sku-explorer.dto'
import { SkuExplorerStrategyRegistry } from './strategies/sku-explorer.strategy'
import {
  SkuAwsEc2Details,
  SkuAwsRdsDetails,
  SkuAzureVmDetails,
  SkuGcpComputeDetails,
} from './entities/sku-analysis.details.entity'
import { SkuAnalysisOverview } from './entities/sku-analysis.entity'
import {
  SkuAwsEc2ComparePricesByRegion,
  SkuAwsRdsComparePricesByRegion,
  SkuAzureVmComparePricesByRegion,
  SkuGcpComputeComparePricesByRegion,
} from './entities/sku-compare-prices-by-region.entity'
import { SkuCompareSavingsOptions } from './entities/sku-compare-savings-options.entity'
import {
  SkuAwsEc2FindBetterAlternatives,
  SkuAzureVmFindBetterAlternatives,
  SkuGcpComputeFindBetterAlternatives,
} from './entities/sku-find-better-alternatives.entity'
import { SkuPlatformChanges } from './entities/sku-platform-changes.entity'
import { SkuProviderChanges } from './entities/sku-provider-changes.entity'
import { SkuRecommendationCards } from './entities/sku-recommendation-cards.entity'
import { SkuRegionChanges } from './entities/sku-region-changes.entity'
import { SkuExplorer } from './entities/sku-explorer.entity'
import {
  SkuPaymentType,
  SkuServiceType,
  SkuTimeOption,
} from './enums/sku-analysis.enums'
import {
  buildSkuExplorerOrderByQuery,
  calculatePrice,
  convertToMiBPerSec,
  createServiceSpecificDto,
  findRegionsByCountry,
  findSmallestPrice,
  getMappedRegions,
  getRegionNameMapping,
  getVmTier,
  mapAwsPaymentTypeToField,
  mapAwsRdsPaymentTypeToField,
  mapGcpPaymentTypeToField,
  mapSpecsToArray,
  transformAwsEc2AdjustedPrices,
  transformAwsRdsAdjustedPrices,
} from './utils/sku-analysis.utils'
import {
  queryAzureVmPrices,
  queryAzureSimilarVms,
} from './utils/cloudprice-azure-db-queries'
import {
  queryAwsEc2Prices,
  queryAwsEc2SimilarInstances,
  queryAwsEc2InstancesByRegion,
  flattenAwsEc2PriceRow,
  fetchAwsEc2PricingDataFromDb,
} from './utils/cloudprice-aws-ec2-db-queries'
import {
  queryGcpComputePrices,
  queryGcpComputeSimilarInstances,
  queryGcpComputeInstancesByRegion,
  fetchGcpComputePricingDataFromDb,
} from './utils/cloudprice-gcp-db-queries'
import {
  queryAwsRdsPrices,
  queryAwsRdsInstancesByRegion,
  fetchAwsRdsPricingDataFromDb,
  flattenAwsRdsPriceRow,
} from './utils/cloudprice-aws-rds-db-queries'
import { SkuRecommendationType } from './enums/sku-recommendation-type.enum'
import { GetSkuRecommendationsListDto } from './dto/get-sku-recommendations-list.dto'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { SkuRecommendationsListResponse } from './entities/sku-recommendations-list.entity'
import { SkuRegionRecommendation } from './entities/sku-region-recommendation.entity'
import { SkuPlatformRecommendation } from './entities/sku-platform-recommendation.entity'
import { SkuProviderRecommendation } from './entities/sku-provider-recommendation.entity'

@Injectable()
export class SkuAnalysisService {
  private logger = new Logger(SkuAnalysisService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly helperService: HelperService,
    private readonly skuExplorerRegistry: SkuExplorerStrategyRegistry,
  ) {}

  async getSkuAnalysisOverview(
    user: CurrentUserInterface,
    skuAnalysisOverviewDto: SkuAnalysisOverviewDto,
  ): Promise<SkuAnalysisOverview> {
    const { provider } = skuAnalysisOverviewDto
    // TODO: Need to implement the logic to get the potential savings and instance count
    const potentialSavings = 0
    const instanceCount = 0

    return {
      provider,
      potentialSavings,
      instanceCount,
    }
  }

  async getSkuExplorer(
    orgId: number,
    skuExplorerDto: SkuExplorerDto,
  ): Promise<SkuExplorer> {
    try {
      const {
        provider,
        filter,
        orderBy,
        skip = 0,
        take = 10,
        isFetchAll = false,
      } = skuExplorerDto

      const order = buildSkuExplorerOrderByQuery(provider, orderBy)
      const paging = isFetchAll
        ? Prisma.empty
        : Prisma.sql`OFFSET ${skip} LIMIT ${take}`

      const strategy = this.skuExplorerRegistry.resolve(
        provider,
        skuExplorerDto.serviceType,
      )
      if (!strategy) {
        throw new BadRequestException('Invalid provider/service specified')
      }

      const query = await strategy.buildQuery(orgId, filter)

      const queryWithPagination = Prisma.sql`${query} ${order} ${paging}`

      const nodes = await this.prisma
        .$queryRaw<any[]>(queryWithPagination)
        .catch(() => {
          throw new InternalServerErrorException(
            ErrorMessage.DATABASE_QUERY_ERROR,
          )
        })

      const mappedNodes = nodes.map((node) => {
        return {
          ...node,
          regionName: getRegionNameMapping(node.regionId, provider),
        }
      })

      if (orderBy?.regionName) {
        mappedNodes.sort((a, b) => {
          const isAscending = orderBy.regionName === SortOrder.asc
          return isAscending
            ? a.regionName.localeCompare(b.regionName)
            : b.regionName.localeCompare(a.regionName)
        })
      }

      const lastUpdatedAt =
        mappedNodes.length > 0 ? mappedNodes[0]?.createdDateTime : new Date()

      return await PaginationUtils.buildRawPaginated(
        this.prisma,
        mappedNodes,
        query,
        skip,
        take,
        isFetchAll,
        lastUpdatedAt,
      )
    } catch (error) {
      this.logger.error(`Failed to get SKU Explorer: ${JSON.stringify(error)}`)
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAzureVmComparePricesByRegion(
    skuAzureVmComparePricesByRegionDto: SkuAzureVmComparePricesByRegionDto,
  ): Promise<SkuAzureVmComparePricesByRegion> {
    try {
      const { currency, tier, vmName, paymentType, timeOption } =
        skuAzureVmComparePricesByRegionDto

      const rows = await queryAzureVmPrices(this.prisma, {
        vmName,
        tier,
        paymentType,
      })

      const result = {
        vmName,
        currency,
        tier,
        paymentType,
        numberOfItems: rows.length,
        lastUpdateDate: (rows[0]?.createdDateTime || new Date()).toISOString(),
        prices: rows.map((row) => ({
          regionId: row.regionId,
          regionName: row.regionName,
          linuxPrice: calculatePrice(row.linuxPrice, timeOption),
          windowsPrice: calculatePrice(row.windowsPrice, timeOption),
        })),
      } as SkuAzureVmComparePricesByRegion

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get sku azure vm compare prices by region: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async findBetterSkuAzureVmAlternatives(
    skuAzureVmFindBetterAlternativesDto: SkuAzureVmFindBetterAlternativesDto,
  ): Promise<SkuAzureVmFindBetterAlternatives> {
    try {
      const {
        vmName,
        recommendationType,
        numSimilarVms,
        regionId: region,
        tier,
        timeOption,
        paymentType,
        currency,
        operatingSystem,
      } = skuAzureVmFindBetterAlternativesDto

      const rows = await queryAzureSimilarVms(this.prisma, {
        vmName,
        regionId: region,
        tier,
        paymentType,
        numSimilarVms,
        recommendationType,
      })

      const result = {
        vmName,
        region,
        currency,
        tier,
        paymentType,
        numberOfItems: rows.length,
        lastUpdateDate: new Date().toISOString(),
        alternatives: rows.map((row) => ({
          name: row.name,
          perfScore: row.perfScore ?? null,
          vCPUs: Number(row.numberOfCores),
          memoryInMB: Number(row.memoryInMB),
          linuxPrice: calculatePrice(row.linuxPrice, timeOption),
          windowsPrice: calculatePrice(row.windowsPrice, timeOption),
          priceDiffPercent: Number(row.priceDiffPercent) || 0,
        })),
      } as SkuAzureVmFindBetterAlternatives

      return result
    } catch (error) {
      this.logger.error(
        `Failed to find better sku azure vm alternatives: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsEc2ComparePricesByRegion(
    skuAwsEc2ComparePricesByRegionDto: SkuAwsEc2ComparePricesByRegionDto,
  ): Promise<SkuAwsEc2ComparePricesByRegion> {
    try {
      const { instanceType, currency, tenancy, paymentType, timeOption } =
        skuAwsEc2ComparePricesByRegionDto

      const { operatingSystem, preInstalledSoftware, bringYourOwnLicense } =
        AwsEc2OperatingSystems[
          skuAwsEc2ComparePricesByRegionDto.operatingSystem
        ]

      const rows = await queryAwsEc2Prices(this.prisma, {
        instanceType,
        tenancy,
        operatingSystem,
        preInstalledSoftware,
        bringYourOwnLicense,
      })

      const flatPrices = rows.map(flattenAwsEc2PriceRow)

      const result = {
        instanceType,
        currency,
        tenancy,
        operatingSystem,
        preInstalledSoftware,
        bringYourOwnLicense,
        paymentType,
        prices: flatPrices.map((ec2) => {
          const fieldPrice = mapAwsPaymentTypeToField(ec2, paymentType as AWSPaymentType)
          const instancePrice = calculatePrice(fieldPrice, timeOption)
          return {
            regionId: ec2.Region,
            regionName: AwsRegionMapping[ec2.Region] || ec2.Region,
            instancePrice,
          }
        }),
      } as SkuAwsEc2ComparePricesByRegion

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get sku aws ec2 compare prices by region: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async findBetterSkuAwsEc2Alternatives(
    skuAwsEc2FindBetterAlternativesDto: SkuAwsEc2FindBetterAlternativesDto,
  ): Promise<SkuAwsEc2FindBetterAlternatives> {
    try {
      const {
        instanceType,
        currency,
        regionId: region,
        tenancy,
        paymentType,
        maxInstances,
        timeOption,
      } = skuAwsEc2FindBetterAlternativesDto

      const { operatingSystem, preInstalledSoftware, bringYourOwnLicense } =
        AwsEc2OperatingSystems[
          skuAwsEc2FindBetterAlternativesDto.operatingSystem
        ]

      const rows = await queryAwsEc2SimilarInstances(this.prisma, {
        instanceType,
        region,
        tenancy,
        operatingSystem,
        preInstalledSoftware,
        bringYourOwnLicense,
        maxInstances,
      })

      const result = {
        instanceType,
        region,
        currency,
        tenancy,
        operatingSystem,
        preInstalledSoftware,
        bringYourOwnLicense,
        paymentType,
        alternatives: rows.map((item) => ({
          instanceType: item.instanceType,
          vCPUs: item.processorVCPUCount,
          memoryInMB: item.memorySizeInMB,
          gpuName: item.gpuName,
          instancePrice: calculatePrice(item.pricePerHour, timeOption),
          priceDiffPercent: item.priceDiffPercent || 0,
        })),
      } as SkuAwsEc2FindBetterAlternatives

      return result
    } catch (error) {
      this.logger.error(
        `Failed to find better sku aws ec2 alternatives: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuGcpComputeComparePricesByRegion(
    skuGcpComputeComparePricesByRegionDto: SkuGcpComputeComparePricesByRegionDto,
  ): Promise<SkuGcpComputeComparePricesByRegion> {
    try {
      const { instanceType, currency, paymentType, timeOption } =
        skuGcpComputeComparePricesByRegionDto

      const { operatingSystem } =
        GcpComputeOperatingSystems[
          skuGcpComputeComparePricesByRegionDto.operatingSystem
        ]

      const rows = await queryGcpComputePrices(this.prisma, {
        instanceType,
        operatingSystem,
      })

      const result = {
        instanceType,
        currency,
        paymentType,
        prices: rows.map((compute) => {
          const fieldPrice = mapGcpPaymentTypeToField(compute, paymentType as GCPPaymentType)
          const computePrice = calculatePrice(fieldPrice, timeOption)
          return {
            regionId: compute.Region,
            regionName: GcpRegionMapping[compute.Region] || compute.Region,
            computePrice,
          }
        }),
      } as SkuGcpComputeComparePricesByRegion

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get sku gcp compute compare prices by region: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsRdsComparePricesByRegion(
    skuAwsRdsComparePricesByRegionDto: SkuAwsRdsComparePricesByRegionDto,
  ): Promise<SkuAwsRdsComparePricesByRegion> {
    try {
      const {
        instanceType,
        currency,
        databaseEngine,
        deploymentOption,
        paymentType,
        timeOption,
      } = skuAwsRdsComparePricesByRegionDto

      const {
        databaseEngine: engine,
        databaseEdition,
        licenseModel,
      } = AwsRdsDatabaseEngine[databaseEngine]

      const { value: option } = AwsRdsDeploymentOption[deploymentOption]

      const rows = await queryAwsRdsPrices(this.prisma, {
        instanceType,
        databaseEngine: engine,
        licenseModel,
        deploymentOption: option,
      })

      const flatPrices = rows.map(flattenAwsRdsPriceRow)

      const result = {
        instanceType,
        currency,
        databaseEngine: engine,
        databaseEdition,
        licenseModel,
        deploymentOption: option,
        paymentType,
        prices: flatPrices.map((rds) => {
          const fieldPrice = mapAwsRdsPaymentTypeToField(rds, paymentType)
          const instancePrice = calculatePrice(fieldPrice, timeOption)
          return {
            regionId: rds.Region,
            regionName: AwsRegionMapping[rds.Region] || rds.Region,
            instancePrice,
          }
        }),
      } as SkuAwsRdsComparePricesByRegion

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get SKU AWS RDS compare prices by region: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async findBetterSkuGcpComputeAlternatives(
    skuGcpComputeFindBetterAlternativesDto: SkuGcpComputeFindBetterAlternativesDto,
  ): Promise<SkuGcpComputeFindBetterAlternatives> {
    try {
      const {
        instanceType,
        currency,
        regionId: region,
        paymentType,
        maxInstances,
        timeOption,
      } = skuGcpComputeFindBetterAlternativesDto

      const { operatingSystem } =
        GcpComputeOperatingSystems[
          skuGcpComputeFindBetterAlternativesDto.operatingSystem
        ]

      const rows = await queryGcpComputeSimilarInstances(this.prisma, {
        instanceType,
        region,
        operatingSystem,
        maxInstances,
      })

      const result = {
        instanceType,
        region,
        currency,
        operatingSystem,
        paymentType,
        alternatives: rows.map((item) => ({
          instanceType: item.instanceType,
          vCPUs: item.processorVCPUCount,
          memoryInMB: item.memorySizeInMB,
          computePrice: calculatePrice(item.pricePerHour, timeOption),
          priceDiffPercent: item.priceDiffPercent || 0,
        })),
      } as SkuGcpComputeFindBetterAlternatives

      return result
    } catch (error) {
      this.logger.error(
        `Failed to find better sku gcp compute alternatives: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAzureVmDetails(
    skuAzureVmDetailsDto: SkuAzureVmDetailsDto,
  ): Promise<SkuAzureVmDetails> {
    const { vmName } = skuAzureVmDetailsDto

    try {
      const azureVm = await this.prisma.exportAzureVmTypes.findFirst({
        where: { vmName },
      })

      if (!azureVm) {
        throw new NotFoundException('SKU AZURE VM not found')
      }

      const result: SkuAzureVmDetails = {
        provider: CloudProvider.AZURE,
        vmName,
        basicSpecs: mapSpecsToArray(
          {
            vmTier: getVmTier(vmName),
            vCPUs: azureVm.numberOfCores,
            memoryInGiB: Number(azureVm.memoryInMB) / 1024,
            cpuArchitecture: azureVm.cpuArchitecture,
          },
          VM_BASIC_LABELS,
        ),
        additionalSpecs: [
          {
            ...VM_STORAGE,
            value: mapSpecsToArray(
              {
                osDiskSize: Number(azureVm.osDiskSizeInMB) / 1024,
                resourceDiskSize: Number(azureVm.resourceDiskSizeInMB) / 1024,
                maxDisks: azureVm.maxDataDiskCount,
                supportPremiumDisk: azureVm.supportPremiumDisk,
                combinedIOPS: Number(azureVm.combinedIOPS),
                uncachedDiskIOPS: Number(azureVm.uncachedDiskIOPS),
                combinedWrite: convertToMiBPerSec(
                  Number(azureVm.combinedWriteBSecond),
                ),
                combinedRead: convertToMiBPerSec(
                  Number(azureVm.combinedReadBSecond),
                ),
              },
              VM_STORAGE_LABELS,
            ),
          },
          {
            ...VM_NETWORKING,
            value: mapSpecsToArray(
              {
                maxNetworkInterfaces: azureVm.maxNetInter,
                rdmaEnabled: azureVm.rdmaEnabled,
                acceleratedNetworking: azureVm.acceleratedNet,
              },
              VM_NETWORKING_LABELS,
            ),
          },
          {
            ...VM_PERFORMANCE,
            value: mapSpecsToArray(
              {
                hyperVGen: azureVm.hyperVGen,
                acus: azureVm.acus,
              },
              VM_PERFORMANCE_LABELS,
            ),
          },
        ],
      }

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get sku azure vm details: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsEc2Details(
    skuAwsEc2DetailsDto: SkuAwsEc2DetailsDto,
  ): Promise<SkuAwsEc2Details> {
    const { instanceType } = skuAwsEc2DetailsDto

    try {
      const awsEc2 = await this.prisma.exportAwsEc2Types.findFirst({
        where: { instanceType },
      })

      if (!awsEc2) {
        throw new NotFoundException('SKU AWS EC2 not found')
      }

      const result: SkuAwsEc2Details = {
        provider: CloudProvider.AWS,
        instanceType,
        basicSpecs: mapSpecsToArray(
          {
            instanceFamily: awsEc2.instanceFamily,
            vCPUs: awsEc2.processorVCPUCount,
            memoryInGiB: Number(awsEc2.memorySizeInMB) / 1024,
            processor: awsEc2.processor,
            cpuArchitecture: awsEc2.processorArchitecture.join(', '),
          },
          INSTANCE_BASIC_LABELS,
        ),
        additionalSpecs: [
          {
            ...EC2_EBS,
            value: mapSpecsToArray(
              {
                ebsOptimized: awsEc2.ebsOptimizedSupport,
                ebsEncryption: awsEc2.ebsEncryptionSupport,
                ebsDedicatedThroughput: awsEc2.ebsDedicatedThroughput,
                ebsOptimizedBaselineBandwidthInMbps:
                  awsEc2.ebsOptimizedBaselineBandwidthInMbps,
                ebsOptimizedBaselineThroughputInMbps:
                  awsEc2.ebsOptimizedBaselineThroughputInMbps,
                ebsOptimizedBaselineIOPS: awsEc2.ebsOptimizedBaselineIOPS,
                ebsOptimizedMaxIOPS: awsEc2.ebsOptimizedMaxIOPS,
                ebsOptimizedMaxBandwidthInMbps:
                  awsEc2.ebsOptimizedMaxBandwidthInMbps,
                ebsOptimizedMaxThroughputInMbps:
                  awsEc2.ebsOptimizedMaxThroughputInMbps,
                ebsNVMe: awsEc2.ebsNVMeSupport,
              },
              EC2_EBS_LABELS,
            ),
          },
          {
            ...EC2_NETWORKING,
            value: mapSpecsToArray(
              {
                networkingPerformance: awsEc2.networkingPerformance,
                networkingEnhancedSupport: awsEc2.networkingEnhancedSupport,
                networkingMaxInterfaces: awsEc2.networkingMaxInterfaces,
                networkingMaxCards: awsEc2.networkingMaxCards,
                networkingIPv4AddressPerInterface:
                  awsEc2.networkingIPv4AddressPerInterface,
                networkingIPv6AddressPerInterface:
                  awsEc2.networkingIPv6AddressPerInterface,
                networkingIPv6Support: awsEc2.networkingIPv6Support,
                networkingENASupport: awsEc2.networkingENASupport || 'required',
                networkingEFASupport: awsEc2.networkingEFASupport,
                networkingEncryptionInTransitSupport:
                  awsEc2.networkingEncryptionInTransitSupport,
                networkingENASRDSupport: awsEc2.networkingENASRDSupport,
              },
              EC2_NETWORKING_LABELS,
            ),
          },
          {
            ...EC2_ACCELERATORS,
            value: mapSpecsToArray(
              {
                hasGPU: awsEc2.hasGPU,
                hasInferenceAccelerator: awsEc2.hasInferenceAccelerator,
                hasFPGA: awsEc2.hasFPGA,
              },
              EC2_ACCELERATORS_LABELS,
            ),
          },
        ],
      }

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get sku aws ec2 details: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsRdsDetails(
    skuAwsRdsDetailsDto: SkuAwsRdsDetailsDto,
  ): Promise<SkuAwsRdsDetails> {
    const { instanceType } = skuAwsRdsDetailsDto

    try {
      const awsRds = await this.prisma.exportAwsRdsTypes.findFirst({
        where: { instanceType },
      })

      if (!awsRds) {
        throw new NotFoundException('SKU AWS RDS not found')
      }

      const result: SkuAwsRdsDetails = {
        provider: CloudProvider.AWS,
        instanceType,
        basicSpecs: mapSpecsToArray(
          {
            instanceFamily: awsRds.instanceFamily,
            vCPUs: awsRds.processorVCPUCount,
            memoryInGiB: Number(awsRds.memorySizeInMB) / 1024,
            processor: awsRds.processor,
            cpuArchitecture: awsRds.processorArchitecture.join(', '),
          },
          INSTANCE_BASIC_LABELS,
        ),
        additionalSpecs: [
          {
            ...RDS_EBS,
            value: mapSpecsToArray(
              {
                ebsOptimized: awsRds.ebsOptimizedSupport,
                ebsEncryption: awsRds.ebsEncryptionSupport,
                ebsDedicatedThroughput: awsRds.ebsDedicatedThroughput,
                ebsOptimizedBaselineBandwidthInMbps:
                  awsRds.ebsOptimizedBaselineBandwidthInMbps,
                ebsOptimizedBaselineThroughputInMbps:
                  awsRds.ebsOptimizedBaselineThroughputInMbps,
                ebsOptimizedBaselineIOPS: awsRds.ebsOptimizedBaselineIOPS,
                ebsOptimizedMaxIOPS: awsRds.ebsOptimizedMaxIOPS,
                ebsOptimizedMaxBandwidthInMbps:
                  awsRds.ebsOptimizedMaxBandwidthInMbps,
                ebsOptimizedMaxThroughputInMbps:
                  awsRds.ebsOptimizedMaxThroughputInMbps,
                ebsNVMe: awsRds.ebsNVMeSupport,
              },
              RDS_EBS_LABELS,
            ),
          },
          {
            ...RDS_NETWORKING,
            value: mapSpecsToArray(
              {
                networkingPerformance: awsRds.networkingPerformance,
                networkingEnhancedSupport: awsRds.networkingEnhancedSupport,
                networkingMaxInterfaces: awsRds.networkingMaxInterfaces,
                networkingMaxCards: awsRds.networkingMaxCards,
                networkingIPv4AddressPerInterface:
                  awsRds.networkingIPv4AddressPerInterface,
                networkingIPv6AddressPerInterface:
                  awsRds.networkingIPv6AddressPerInterface,
                networkingIPv6Support: awsRds.networkingIPv6Support,
                networkingENASupport: awsRds.networkingENASupport || 'required',
                networkingEFASupport: awsRds.networkingEFASupport,
                networkingEncryptionInTransitSupport:
                  awsRds.networkingEncryptionInTransitSupport,
                networkingENASRDSupport: awsRds.networkingENASRDSupport,
              },
              RDS_NETWORKING_LABELS,
            ),
          },
          {
            ...RDS_INSTANCE_STORAGE,
            value: mapSpecsToArray(
              {
                storageSupport: awsRds.instanceStorageSupport,
                storageSize: `${awsRds.instanceStorageDiskCount} x ${
                  awsRds.instanceStorageDiskSizeInGB
                } ${awsRds.instanceStorageDiskType.toUpperCase()}`,
                nvmeSupport: awsRds.instanceStorageNVMeSupport,
                encryptionSupport: awsRds.instanceStorageEncryptionSupport,
              },
              RDS_INSTANCE_STORAGE_LABELS,
            ),
          },
        ],
      }

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get sku aws rds details: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuGcpComputeDetails(
    skuGcpComputeDetailsDto: SkuGcpComputeDetailsDto,
  ): Promise<SkuGcpComputeDetails> {
    const { instanceType } = skuGcpComputeDetailsDto

    try {
      const gcpCompute = await this.prisma.exportGcpComputeTypes.findFirst({
        where: { instanceType },
      })

      if (!gcpCompute) {
        throw new NotFoundException('SKU GCP Compute not found')
      }

      const result: SkuGcpComputeDetails = {
        provider: CloudProvider.GCP,
        instanceType,
        basicSpecs: mapSpecsToArray(
          {
            instanceFamily: gcpCompute.instanceFamily,
            vCPUs: gcpCompute.processorVCPUCount,
            memoryInGiB: Number(gcpCompute.memorySizeInMB) / 1024,
            cpuArchitecture: gcpCompute.processorArchitecture,
          },
          INSTANCE_BASIC_LABELS,
        ),
        additionalSpecs: [
          {
            ...GCP_COMPUTE,
            value: mapSpecsToArray(
              {
                processor: gcpCompute.processor,
                processorIsSharedCPU: gcpCompute.processorIsSharedCPU,
                sustainedDiscounts: gcpCompute.sustainedDiscounts,
              },
              GCP_COMPUTE_LABELS,
            ),
          },
          {
            ...COMPUTE_STORAGE,
            value: mapSpecsToArray(
              {
                maximumPersistentDisks: gcpCompute.maximumPersistentDisks,
                maximumPersistentDisksSizeGB:
                  gcpCompute.maximumPersistentDisksSizeGB,
                localSSD: gcpCompute.localSSD
                  ? `${gcpCompute.localSSD} (Max Size: ${gcpCompute.maxLocalSSDGB} GB)`
                  : 'No',
                diskInterfaceType: gcpCompute.diskInterfaceType.join(', '),
                extremePDs: gcpCompute.extremePDs,
                hyperdiskExtreme: gcpCompute.hyperdiskExtreme,
                hyperdiskThroughput: gcpCompute.hyperdiskThroughput,
              },
              COMPUTE_STORAGE_LABELS,
            ),
          },
          {
            ...COMPUTE_NETWORKING,
            value: mapSpecsToArray(
              {
                networkInterfaces: gcpCompute.networkInterfaces.join(', '),
              },
              COMPUTE_NETWORKING_LABELS,
            ),
          },
          {
            ...COMPUTE_VIRTUALIZATION_PERFORMANCE,
            value: mapSpecsToArray(
              {
                nestedVirtualization: gcpCompute.nestedVirtualization,
                soleTenancy: gcpCompute.soleTenancy,
              },
              COMPUTE_VIRTUALIZATION_PERFORMANCE_LABELS,
            ),
          },
        ],
      }

      return result
    } catch (error) {
      this.logger.error(
        `Failed to get sku gcp compute details: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAzureVmRegionChanges(
    skuAzureVmRegionChangesDto: SkuAzureVmRegionChangesDto,
  ): Promise<SkuRegionChanges> {
    try {
      const { tier, vmName, regionId, paymentType, timeOption } =
        skuAzureVmRegionChangesDto

      const rows = await queryAzureVmPrices(this.prisma, {
        vmName,
        tier,
        paymentType,
      })

      // Calculate adjusted prices based on timeOption
      const adjustedPrices = rows.map((row) => ({
        regionId: row.regionId,
        regionName: row.regionName,
        linuxPrice: calculatePrice(row.linuxPrice, timeOption),
        windowsPrice: calculatePrice(row.windowsPrice, timeOption),
      }))

      // Find the baseline price for the specified regionId
      const baselineVm = adjustedPrices.find((vm) => vm.regionId === regionId)

      if (!baselineVm) {
        throw new Error(`Region with ID '${regionId}' not found in the data.`)
      }

      const baselinePrice = baselineVm.linuxPrice

      // Calculate price difference percentage for each region
      const regionsInSameCountry = findRegionsByCountry(regionId)[
        CloudProvider.AZURE
      ].map((region) => region.code)

      const results = adjustedPrices
        .map((vm) => {
          const priceDiffPercent = baselinePrice > 0
            ? ((vm.linuxPrice - baselinePrice) / baselinePrice) * 100
            : 0

          return {
            regionId: vm.regionId,
            regionName: vm.regionName,
            instancePrice: vm.linuxPrice,
            priceDiffPercent,
          }
        })
        .filter((result) => regionsInSameCountry.includes(result.regionId))

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU Azure VM region changes: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsEc2RegionChanges(
    skuAwsEc2RegionChangesDto: SkuAwsEc2RegionChangesDto,
  ): Promise<SkuRegionChanges> {
    try {
      const {
        instanceType,
        regionId,
        tenancy,
        paymentType,
        timeOption,
      } = skuAwsEc2RegionChangesDto

      const { operatingSystem, preInstalledSoftware, bringYourOwnLicense } =
        AwsEc2OperatingSystems[skuAwsEc2RegionChangesDto.operatingSystem]

      const rows = await queryAwsEc2Prices(this.prisma, {
        instanceType,
        tenancy,
        operatingSystem,
        preInstalledSoftware,
        bringYourOwnLicense,
      })

      const flatPrices = rows.map(flattenAwsEc2PriceRow)

      // Calculate adjusted prices for each region
      const adjustedPrices = flatPrices.map((ec2) => {
        const fieldPrice = mapAwsPaymentTypeToField(ec2, paymentType as AWSPaymentType)
        const instancePrice = calculatePrice(fieldPrice, timeOption)

        return {
          regionId: ec2.Region,
          regionName: AwsRegionMapping[ec2.Region],
          instancePrice,
        }
      })

      // Find the baseline price for the specified regionId
      const baselineInstance = adjustedPrices.find(
        (ec2) => ec2.regionId === regionId,
      )

      if (!baselineInstance) {
        throw new Error(`Region with ID '${regionId}' not found in the data.`)
      }

      const baselinePrice = baselineInstance.instancePrice

      // Calculate price difference percentage for each region
      const regionsInSameCountry = findRegionsByCountry(regionId)[
        CloudProvider.AWS
      ].map((region) => region.code)

      const results = adjustedPrices
        .map((ec2) => {
          const priceDiffPercent = baselinePrice > 0
            ? ((ec2.instancePrice - baselinePrice) / baselinePrice) * 100
            : 0

          return {
            regionId: ec2.regionId,
            regionName: ec2.regionName,
            instancePrice: ec2.instancePrice,
            priceDiffPercent,
          }
        })
        .filter((result) => regionsInSameCountry.includes(result.regionId))

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU AWS EC2 region changes: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuGcpComputeRegionChanges(
    skuGcpComputeRegionChangesDto: SkuGcpComputeRegionChangesDto,
  ): Promise<SkuRegionChanges> {
    try {
      const { instanceType, paymentType, timeOption, regionId } =
        skuGcpComputeRegionChangesDto

      const { operatingSystem } =
        GcpComputeOperatingSystems[
          skuGcpComputeRegionChangesDto.operatingSystem
        ]

      const rows = await queryGcpComputePrices(this.prisma, {
        instanceType,
        operatingSystem,
      })

      // Calculate adjusted prices for each region
      const adjustedPrices = rows.map((compute) => {
        const fieldPrice = mapGcpPaymentTypeToField(compute, paymentType as GCPPaymentType)
        const computePrice = calculatePrice(fieldPrice, timeOption)

        return {
          regionId: compute.Region,
          regionName: GcpRegionMapping[compute.Region],
          instancePrice: computePrice,
        }
      })

      // Find the baseline price for the specified regionId
      const baselineCompute = adjustedPrices.find(
        (compute) => compute.regionId === regionId,
      )

      if (!baselineCompute) {
        throw new Error(`Region with ID '${regionId}' not found in the data.`)
      }

      const baselinePrice = baselineCompute.instancePrice

      // Calculate price difference percentage for each region
      const regionsInSameCountry = findRegionsByCountry(regionId)[
        CloudProvider.GCP
      ].map((region) => region.code)

      const results = adjustedPrices
        .map((compute) => {
          const priceDiffPercent = baselinePrice > 0
            ? ((compute.instancePrice - baselinePrice) / baselinePrice) * 100
            : 0

          return {
            regionId: compute.regionId,
            regionName: compute.regionName,
            instancePrice: compute.instancePrice,
            priceDiffPercent,
          }
        })
        .filter((result) => regionsInSameCountry.includes(result.regionId))

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU GCP compute region changes: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsRdsRegionChanges(
    skuAwsRdsRegionChangesDto: SkuAwsRdsRegionChangesDto,
  ): Promise<SkuRegionChanges> {
    try {
      const {
        instanceType,
        regionId,
        databaseEngine,
        deploymentOption,
        paymentType,
        timeOption,
      } = skuAwsRdsRegionChangesDto

      const {
        databaseEngine: engine,
        databaseEdition,
        licenseModel,
      } = AwsRdsDatabaseEngine[databaseEngine]

      const { value: option } = AwsRdsDeploymentOption[deploymentOption]

      const rows = await queryAwsRdsPrices(this.prisma, {
        instanceType,
        databaseEngine: engine,
        licenseModel,
        deploymentOption: option,
      })

      const flatPrices = rows.map(flattenAwsRdsPriceRow)

      // Calculate adjusted prices for each region
      const adjustedPrices = flatPrices.map((rds) => {
        const fieldPrice = mapAwsRdsPaymentTypeToField(rds, paymentType)
        const instancePrice = calculatePrice(fieldPrice, timeOption)

        return {
          regionId: rds.Region,
          regionName: AwsRegionMapping[rds.Region],
          instancePrice,
        }
      })

      // Find the baseline price for the specified regionId
      const baselineInstance = adjustedPrices.find(
        (rds) => rds.regionId === regionId,
      )

      if (!baselineInstance) {
        throw new Error(`Region with ID '${regionId}' not found in the data.`)
      }

      const baselinePrice = baselineInstance.instancePrice

      // Calculate price difference percentage for each region
      const regionsInSameCountry = findRegionsByCountry(regionId)[
        CloudProvider.AWS
      ].map((region) => region.code)

      const results = adjustedPrices
        .map((rds) => {
          const priceDiffPercent = baselinePrice > 0
            ? ((rds.instancePrice - baselinePrice) / baselinePrice) * 100
            : 0

          return {
            regionId: rds.regionId,
            regionName: rds.regionName,
            instancePrice: rds.instancePrice,
            priceDiffPercent,
          }
        })
        .filter((result) => regionsInSameCountry.includes(result.regionId))

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU AWS RDS region changes: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAzureVmCompareSavingsOptions(
    skuAzureVmCompareSavingsOptionsDto: SkuAzureVmCompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    try {
      const { tier, vmName, regionId, timeOption } =
        skuAzureVmCompareSavingsOptionsDto

      // Fetch ALL paymentTypes for this vmName+tier+region (no paymentType filter)
      const rows = await queryAzureVmPrices(this.prisma, {
        vmName,
        tier,
        regionId,
      })

      const adjustedPrices = rows.flatMap((row) => [
        {
          label: row.paymentType,
          type: 'Linux',
          price: calculatePrice(row.linuxPrice, timeOption),
        },
        {
          label: row.paymentType,
          type: 'Windows',
          price: calculatePrice(row.windowsPrice, timeOption),
        },
      ])

      // Get baseline prices for each type
      const baselineLinuxVm = adjustedPrices.find(
        (vm) => vm.label === 'pay-as-you-go' && vm.type === 'Linux',
      )
      const baselineWindowsVm = adjustedPrices.find(
        (vm) => vm.label === 'pay-as-you-go' && vm.type === 'Windows',
      )

      // Set individual baseline prices
      const baselineLinuxPrice = baselineLinuxVm?.price || 0
      const baselineWindowsPrice = baselineWindowsVm?.price || 0

      const options = adjustedPrices.map((vm) => {
        // Determine the baseline price for the current vm.type
        const baselinePrice =
          vm.type === 'Linux' ? baselineLinuxPrice : baselineWindowsPrice

        // Calculate discount relative to the baseline price
        const discount = baselinePrice
          ? ((baselinePrice - vm.price) / baselinePrice) * 100
          : 0

        const paymentType = AzureVmPaymentTypes.find(
          (type) => type.Name.toLowerCase() === vm.label.toLowerCase(),
        )

        return {
          label: paymentType?.DisplayName || vm.label,
          type: vm.type,
          price: vm.price,
          discount,
        }
      })

      return { options }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU Azure VM compare savings options: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsEc2CompareSavingsOptions(
    skuAwsEc2CompareSavingsOptionsDto: SkuAwsEc2CompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    try {
      const {
        instanceType,
        regionId,
        tenancy,
        paymentType,
        timeOption,
      } = skuAwsEc2CompareSavingsOptionsDto

      const { operatingSystem, preInstalledSoftware, bringYourOwnLicense } =
        AwsEc2OperatingSystems[
          skuAwsEc2CompareSavingsOptionsDto.operatingSystem
        ]

      const rows = await queryAwsEc2Prices(this.prisma, {
        instanceType,
        tenancy,
        operatingSystem,
        preInstalledSoftware,
        bringYourOwnLicense,
        regionId,
      })

      const flatPrices = rows.map(flattenAwsEc2PriceRow)

      // Build compatible data structure for transformAwsEc2AdjustedPrices
      const apiCompatData = { Prices: flatPrices, PaymentType: paymentType }

      const adjustedPrices = transformAwsEc2AdjustedPrices(apiCompatData, timeOption)

      const baselineCompute = adjustedPrices.find(
        (ec2) => ec2.label === 'On Demand',
      )

      const baselinePrice = baselineCompute.price

      const options = adjustedPrices.map((ec2) => {
        const discount = baselinePrice
          ? ((baselinePrice - ec2.price) / baselinePrice) * 100
          : 0

        return {
          label: ec2.label,
          type: ec2.type,
          price: ec2.price,
          discount,
        }
      })

      return { options }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU AWS EC2 compare savings options: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuGcpComputeCompareSavingsOptions(
    skuGcpComputeCompareSavingsOptionsDto: SkuGcpComputeCompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    try {
      const { instanceType, paymentType, timeOption, regionId } =
        skuGcpComputeCompareSavingsOptionsDto

      const { operatingSystem } =
        GcpComputeOperatingSystems[
          skuGcpComputeCompareSavingsOptionsDto.operatingSystem
        ]

      const rows = await queryGcpComputePrices(this.prisma, {
        instanceType,
        operatingSystem,
        regionId,
      })

      const adjustedPrices = rows.map((compute) => [
        {
          label: 'On Demand',
          type: '',
          price: calculatePrice(compute.PriceOnDemand, timeOption),
        },
        {
          label: '1 Year Commit',
          type: '',
          price: calculatePrice(compute.PriceCommit1Yr, timeOption),
        },
        {
          label: '50% Monthly SUD',
          type: '',
          price: calculatePrice(compute.PriceSustainedDiscounts50, timeOption),
        },
        {
          label: '75% Monthly SUD',
          type: '',
          price: calculatePrice(compute.PriceSustainedDiscounts75, timeOption),
        },
        {
          label: '100% Monthly SUD',
          type: '',
          price: calculatePrice(compute.PriceSustainedDiscounts100, timeOption),
        },
        {
          label: '3 Year Commit',
          type: '',
          price: calculatePrice(compute.PriceCommit3Yr, timeOption),
        },
        {
          label: 'Spot',
          type: '',
          price: calculatePrice(compute.PriceSpot, timeOption),
        },
      ]).flat()

      const baselineCompute = adjustedPrices.find(
        (compute) => compute.label === 'On Demand',
      )

      const baselinePrice = baselineCompute.price

      const options = adjustedPrices.map((compute) => {
        const discount = baselinePrice
          ? ((baselinePrice - compute.price) / baselinePrice) * 100
          : 0

        return {
          label: compute.label,
          type: compute.type,
          price: compute.price,
          discount,
        }
      })

      return { options }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU GCP Compute compare savings options: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsRdsCompareSavingsOptions(
    skuAwsRdsCompareSavingsOptionsDto: SkuAwsRdsCompareSavingsOptionsDto,
  ): Promise<SkuCompareSavingsOptions> {
    try {
      const {
        instanceType,
        regionId,
        databaseEngine,
        deploymentOption,
        paymentType,
        timeOption,
      } = skuAwsRdsCompareSavingsOptionsDto

      const {
        databaseEngine: engine,
        databaseEdition,
        licenseModel,
      } = AwsRdsDatabaseEngine[databaseEngine]

      const { value: option } = AwsRdsDeploymentOption[deploymentOption]

      const rows = await queryAwsRdsPrices(this.prisma, {
        instanceType,
        databaseEngine: engine,
        licenseModel,
        deploymentOption: option,
        regionId,
      })

      const flatPrices = rows.map(flattenAwsRdsPriceRow)

      // Build compatible data structure for transformAwsRdsAdjustedPrices
      const apiCompatData = { Prices: flatPrices, PaymentType: paymentType }

      const adjustedPrices = transformAwsRdsAdjustedPrices(apiCompatData, timeOption)

      const baselineRds = adjustedPrices.find(
        (rds) => rds.label === 'On Demand',
      )

      const baselinePrice = baselineRds?.price || 0

      const options = adjustedPrices.map((rds) => {
        const discount = baselinePrice
          ? ((baselinePrice - rds.price) / baselinePrice) * 100
          : 0

        return {
          label: rds.label,
          type: rds.type,
          price: rds.price,
          discount,
        }
      })

      return { options }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU AWS RDS compare savings options: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAzureVmPlatformChanges(
    skuAzureVmPlatformChangesDto: SkuAzureVmPlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    try {
      const {
        vmName,
        recommendationType,
        numSimilarVms,
        regionId: region,
        tier,
        timeOption,
        paymentType,
        operatingSystem,
      } = skuAzureVmPlatformChangesDto

      const rows = await queryAzureSimilarVms(this.prisma, {
        vmName,
        regionId: region,
        tier,
        paymentType,
        numSimilarVms,
        recommendationType,
      })

      const isWindows = operatingSystem?.toUpperCase().startsWith('WINDOWS')

      const results = rows.map((row) => ({
          name: row.name,
          vCPUs: Number(row.numberOfCores),
          memoryInMB: Number(row.memoryInMB),
          processor: (row.cpuDesc === '\\N' ? '' : row.cpuDesc) || '',
          operatingSystem: isWindows ? 'Windows' : 'Linux',
          price: calculatePrice(
            isWindows ? row.windowsPrice : row.linuxPrice,
            timeOption,
          ),
          priceDiffPercent: Number(row.priceDiffPercent) || 0,
        }))

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU Azure VM Platform Changes: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsEc2PlatformChanges(
    skuAwsEc2PlatformChangesDto: SkuAwsEc2PlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    try {
      const {
        instanceType,
        regionId: region,
        tenancy,
        paymentType,
        timeOption,
      } = skuAwsEc2PlatformChangesDto

      const { operatingSystem, preInstalledSoftware, bringYourOwnLicense } =
        AwsEc2OperatingSystems[skuAwsEc2PlatformChangesDto.operatingSystem]

      const awsEc2 = await this.prisma.exportAwsEc2Types.findFirst({
        where: { instanceType },
        select: {
          instanceType: true,
          processorVCPUCount: true,
          memorySizeInMB: true,
        },
      })

      const items = await queryAwsEc2InstancesByRegion(this.prisma, {
        region,
        tenancy,
        operatingSystem,
        preInstalledSoftware,
        bringYourOwnLicense,
      })

      const filteredItems = items.filter(
        (item) =>
          item.ProcessorVCPUCount === Number(awsEc2.processorVCPUCount) &&
          item.MemorySizeInMB === Number(awsEc2.memorySizeInMB),
      )

      const baseInstance = filteredItems.find(
        (item) => item.InstanceType === awsEc2.instanceType,
      )

      const basePrice = baseInstance?.PricePerHour || 0

      const results = filteredItems.map((value) => {
        const price = calculatePrice(value.PricePerHour, timeOption)
        const priceDiffPercent =
          basePrice > 0
            ? ((value.PricePerHour - basePrice) / basePrice) * 100
            : 0

        return {
          name: value.InstanceType,
          vCPUs: value.ProcessorVCPUCount,
          memoryInMB: value.MemorySizeInMB,
          processor: value.Processor === '\\N' ? '' : value.Processor || '',
          operatingSystem: operatingSystem || '',
          price,
          priceDiffPercent,
        }
      })

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU AWS EC2 Platform Changes: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuGcpComputePlatformChanges(
    skuGcpComputePlatformChangesDto: SkuGcpComputePlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    try {
      const {
        instanceType,
        regionId: region,
        paymentType,
        timeOption,
      } = skuGcpComputePlatformChangesDto

      const { operatingSystem } =
        GcpComputeOperatingSystems[
          skuGcpComputePlatformChangesDto.operatingSystem
        ]

      const gcpCompute = await this.prisma.exportGcpComputeTypes.findFirst({
        where: { instanceType },
        select: {
          instanceType: true,
          processorVCPUCount: true,
          memorySizeInMB: true,
        },
      })

      const items = await queryGcpComputeInstancesByRegion(this.prisma, {
        region,
        operatingSystem,
      })

      const filteredItems = items.filter(
        (item) =>
          item.ProcessorVCPUCount === Number(gcpCompute.processorVCPUCount) &&
          item.MemorySizeInMB === Number(gcpCompute.memorySizeInMB),
      )

      const baseInstance = filteredItems.find(
        (item) => item.InstanceType === gcpCompute.instanceType,
      )

      const basePrice = baseInstance?.PricePerHour || 0

      const results = filteredItems.map((value) => {
        const price = calculatePrice(value.PricePerHour, timeOption)
        const priceDiffPercent =
          basePrice > 0
            ? ((value.PricePerHour - basePrice) / basePrice) * 100
            : 0

        return {
          name: value.InstanceType,
          vCPUs: value.ProcessorVCPUCount,
          memoryInMB: value.MemorySizeInMB,
          processor: value.Processor === '\\N' ? '' : value.Processor || '',
          operatingSystem: operatingSystem || '',
          price,
          priceDiffPercent,
        }
      })

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU GCP Compute Platform Changes: ${JSON.stringify(
          error,
        )}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getSkuAwsRdsPlatformChanges(
    skuAwsRdsPlatformChangesDto: SkuAwsRdsPlatformChangesDto,
  ): Promise<SkuPlatformChanges> {
    try {
      const {
        instanceType,
        regionId: region,
        databaseEngine,
        deploymentOption,
        maxInstances,
        timeOption,
      } = skuAwsRdsPlatformChangesDto

      const {
        databaseEngine: engine,
        licenseModel,
      } = AwsRdsDatabaseEngine[databaseEngine]

      const { value: option } = AwsRdsDeploymentOption[deploymentOption]

      const awsRds = await this.prisma.exportAwsRdsTypes.findFirst({
        where: { instanceType },
        select: {
          instanceType: true,
          processorVCPUCount: true,
          memorySizeInMB: true,
        },
      })

      const items = await queryAwsRdsInstancesByRegion(this.prisma, {
        region,
        databaseEngine: engine,
        licenseModel,
        deploymentOption: option,
      })

      const filteredItems = items.filter(
        (item) =>
          item.ProcessorVCPUCount === Number(awsRds.processorVCPUCount) &&
          item.MemorySizeInMB === Number(awsRds.memorySizeInMB),
      )

      const baseInstance = filteredItems.find(
        (item) => item.InstanceType === awsRds.instanceType,
      )

      const basePrice = baseInstance?.PricePerHour || 0

      const results = filteredItems.slice(0, maxInstances).map((item) => {
        const price = calculatePrice(item.PricePerHour, timeOption)
        const priceDiffPercent = basePrice
          ? ((price - calculatePrice(basePrice, timeOption)) /
              calculatePrice(basePrice, timeOption)) *
            100
          : 0

        return {
          name: item.InstanceType,
          vCPUs: item.ProcessorVCPUCount,
          memoryInMB: item.MemorySizeInMB,
          processor: item.Processor === '\\N' ? '' : item.Processor || '',
          databaseEngine: engine,
          price,
          priceDiffPercent,
        }
      })

      return { results }
    } catch (error) {
      this.logger.error(
        `Failed to get SKU AWS RDS Platform Changes: ${JSON.stringify(error)}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  /**
   * Retrieve provider changes for an Azure VM
   * @param skuAzureVmProviderChangesDto DTO containing VM details
   * @returns Comparison results across cloud providers
   */
  async getSkuAzureVmProviderChanges(
    skuAzureVmProviderChangesDto: SkuAzureVmProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    try {
      const {
        vmName,
        regionId: azureRegion,
        operatingSystem,
      } = skuAzureVmProviderChangesDto

      const mappedRegion = getMappedRegions(CloudProvider.AZURE, azureRegion)

      const azureVmType = await this.fetchAzureVmType(vmName)

      if (!azureVmType || !mappedRegion) {
        return { results: [] }
      }

      const includeSimilarTypes = false

      const bestPriceResults = await Promise.all([
        this.findBestPriceAzureVm(
          azureVmType,
          mappedRegion,
          operatingSystem,
          includeSimilarTypes,
        ),
        this.findBestPriceAwsEc2(azureVmType, mappedRegion, operatingSystem),
        this.findBestPriceGcpCompute(
          azureVmType,
          mappedRegion,
          operatingSystem,
        ),
      ])

      return { results: bestPriceResults }
    } catch (error) {
      return this.handleProviderChangesError(
        'Azure VM',
        error,
        'Failed to get SKU Azure VM Provider Changes',
      )
    }
  }

  /**
   * Retrieve provider changes for an AWS EC2 instance
   * @param skuAwsEc2ProviderChangesDto DTO containing EC2 instance details
   * @returns Comparison results across cloud providers
   */
  async getSkuAwsEc2ProviderChanges(
    skuAwsEc2ProviderChangesDto: SkuAwsEc2ProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    try {
      const { instanceType, regionId: awsRegion } = skuAwsEc2ProviderChangesDto

      const { operatingSystem } =
        AwsEc2OperatingSystems[skuAwsEc2ProviderChangesDto.operatingSystem]

      const mappedRegion = getMappedRegions(CloudProvider.AWS, awsRegion)

      const awsEc2Type = await this.fetchAwsEc2Type(instanceType)

      if (!awsEc2Type || !mappedRegion) {
        return { results: [] }
      }

      const includeSimilarTypes = false

      const bestPriceResults = await Promise.all([
        this.findBestPriceAwsEc2(
          awsEc2Type,
          mappedRegion,
          operatingSystem,
          includeSimilarTypes,
        ),
        this.findBestPriceAzureVm(awsEc2Type, mappedRegion, operatingSystem),
        this.findBestPriceGcpCompute(awsEc2Type, mappedRegion, operatingSystem),
      ])

      return { results: bestPriceResults }
    } catch (error) {
      return this.handleProviderChangesError(
        'AWS EC2',
        error,
        'Failed to get SKU AWS EC2 Provider Changes',
      )
    }
  }

  /**
   * Retrieve provider changes for a GCP Compute instance
   * @param skuGcpComputeProviderChangesDto DTO containing GCP instance details
   * @returns Comparison results across cloud providers
   */
  async getSkuGcpComputeProviderChanges(
    skuGcpComputeProviderChangesDto: SkuGcpComputeProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    try {
      const { instanceType, regionId: gcpRegion } =
        skuGcpComputeProviderChangesDto

      const { operatingSystem } =
        GcpComputeOperatingSystems[
          skuGcpComputeProviderChangesDto.operatingSystem
        ]

      const mappedRegion = getMappedRegions(CloudProvider.GCP, gcpRegion)

      const gcpComputeType = await this.fetchGcpComputeType(instanceType)

      if (!gcpComputeType || !mappedRegion) {
        return { results: [] }
      }

      const includeSimilarTypes = false

      const bestPriceResults = await Promise.all([
        this.findBestPriceGcpCompute(
          gcpComputeType,
          mappedRegion,
          operatingSystem,
          includeSimilarTypes,
        ),
        this.findBestPriceAwsEc2(gcpComputeType, mappedRegion, operatingSystem),
        this.findBestPriceAzureVm(
          gcpComputeType,
          mappedRegion,
          operatingSystem,
        ),
      ])

      return { results: bestPriceResults }
    } catch (error) {
      return this.handleProviderChangesError(
        'GCP Compute',
        error,
        'Failed to get SKU GCP Compute Provider Changes',
      )
    }
  }

  /**
   * Retrieve provider changes for an AWS RDS instance
   * @param skuAwsRdsProviderChangesDto DTO containing RDS instance details
   * @returns Comparison results across cloud providers
   */
  async getSkuAwsRdsProviderChanges(
    skuAwsRdsProviderChangesDto: SkuAwsRdsProviderChangesDto,
  ): Promise<SkuProviderChanges> {
    try {
      const {
        instanceType,
        regionId: awsRegion,
        currency,
        databaseEngine,
        deploymentOption,
        paymentType,
      } = skuAwsRdsProviderChangesDto

      const mappedRegion = getMappedRegions(CloudProvider.AWS, awsRegion)

      const awsRdsType = await this.fetchAwsRdsType(instanceType)

      if (!awsRdsType || !mappedRegion) {
        return { results: [] }
      }

      const {
        databaseEngine: engine,
        databaseEdition,
        licenseModel,
      } = AwsRdsDatabaseEngine[databaseEngine]

      const { value: deploymentOptionValue } =
        AwsRdsDeploymentOption[deploymentOption]

      // For RDS, we only show AWS data as per requirements
      // Azure and GCP will show empty with "coming soon" message
      const awsResult = await this.findBestPriceAwsRds(
        awsRdsType,
        mappedRegion,
        engine,
        databaseEdition,
        licenseModel,
        deploymentOptionValue,
        paymentType,
        currency,
      )

      const azureResult = {
        name: '',
        regionId: '',
        operatingSystem: '',
        vCPUs: 0,
        memoryInMB: 0,
        provider: CloudProvider.AZURE,
        pricePerHour: 0,
        pricePerMonth: 0,
        paymentType: '',
      }

      const gcpResult = {
        name: '',
        regionId: '',
        operatingSystem: '',
        vCPUs: 0,
        memoryInMB: 0,
        provider: CloudProvider.GCP,
        pricePerHour: 0,
        pricePerMonth: 0,
        paymentType: '',
      }

      // Return only AWS result for now, other providers coming soon
      const results = [awsResult, azureResult, gcpResult]

      return { results }
    } catch (error) {
      return this.handleProviderChangesError(
        'AWS RDS',
        error,
        'Failed to get SKU AWS RDS Provider Changes',
      )
    }
  }

  /**
   * Find best-priced Azure VM
   * @param sourceType Source VM/instance type
   * @param mappedRegion Mapped regions
   * @returns Provider comparison result
   */
  private async findBestPriceAzureVm(
    sourceType: any,
    mappedRegion: Record<string, string>,
    operatingSystem: string,
    includeSimilarTypes: boolean = true,
  ): Promise<ProviderComparisonResult> {
    const azureVmTypes = await this.findMatchingAzureVmTypes(sourceType)
    const azureVms = includeSimilarTypes
      ? azureVmTypes.map((t) => t.vmName)
      : [sourceType.vmName]

    const azureVmPrice = await this.prisma.exportAzureVmPrices.findFirst({
      where: {
        vmName: { in: azureVms },
        regionId: mappedRegion.AZURE,
        linuxPrice: { gt: 0 },
        paymentType: 'pay-as-you-go',
        tier: 'Standard',
      },
      orderBy: { linuxPrice: 'asc' },
    })

    return this.createProviderComparisonResult(
      CloudProvider.AZURE,
      azureVmPrice?.vmName || '',
      azureVmPrice.regionId,
      sourceType.numberOfCores || sourceType.processorVCPUCount,
      sourceType.memoryInMB || sourceType.memorySizeInMB,
      azureVmPrice?.paymentType || '',
      azureVmPrice?.linuxPrice || 0,
      operatingSystem,
    )
  }

  /**
   * Find best-priced AWS EC2 instance
   * @param sourceType Source VM/instance type
   * @param mappedRegion Mapped regions
   * @returns Provider comparison result
   */
  private async findBestPriceAwsEc2(
    sourceType: any,
    mappedRegion: Record<string, string>,
    operatingSystem: string,
    includeSimilarTypes: boolean = true,
  ): Promise<ProviderComparisonResult> {
    const awsEc2Types = await this.findMatchingAwsEc2Types(
      sourceType,
      mappedRegion.AWS,
    )

    const awsInstances = awsEc2Types.map((t) => t.instanceType)

    // Map DTO OS enum (e.g. "LINUX") to AWS DB value (e.g. "Linux")
    const awsOs =
      AwsEc2OperatingSystems[operatingSystem]?.operatingSystem ||
      operatingSystem

    const allAwsPricingData = await fetchAwsEc2PricingDataFromDb(
      this.prisma,
      includeSimilarTypes ? awsInstances : [sourceType.instanceType],
      mappedRegion.AWS,
      awsOs,
    )

    const awsOverallLowest = this.findLowestPricedInstance(allAwsPricingData)

    return this.createProviderComparisonResult(
      CloudProvider.AWS,
      awsOverallLowest?.instanceType || '',
      awsOverallLowest?.region || '',
      sourceType.processorVCPUCount || sourceType.numberOfCores,
      sourceType.memoryInMB || sourceType.memorySizeInMB,
      awsOverallLowest?.field || '',
      awsOverallLowest?.value || 0,
      operatingSystem,
    )
  }

  /**
   * Find best-priced GCP Compute instance
   * @param sourceType Source VM/instance type
   * @param mappedRegion Mapped regions
   * @returns Provider comparison result
   */
  private async findBestPriceGcpCompute(
    sourceType: any,
    mappedRegion: Record<string, string>,
    operatingSystem: string,
    includeSimilarTypes: boolean = true,
  ): Promise<ProviderComparisonResult> {
    const gcpComputeTypes = await this.findMatchingGcpComputeTypes(
      sourceType,
      mappedRegion.GCP,
    )

    const gcpInstances = gcpComputeTypes.map((t) => t.instanceType)

    // Map DTO OS enum (e.g. "LINUX") to GCP DB value (e.g. "Linux")
    const gcpOs =
      GcpComputeOperatingSystems[operatingSystem]?.operatingSystem ||
      operatingSystem

    const allGcpPricingData = await fetchGcpComputePricingDataFromDb(
      this.prisma,
      includeSimilarTypes ? gcpInstances : [sourceType.instanceType],
      mappedRegion.GCP,
      gcpOs,
    )

    const gcpOverallLowest = this.findLowestPricedInstance(allGcpPricingData)

    return this.createProviderComparisonResult(
      CloudProvider.GCP,
      gcpOverallLowest?.instanceType || '',
      gcpOverallLowest?.region || '',
      sourceType.processorVCPUCount || sourceType.numberOfCores,
      sourceType.memoryInMB || sourceType.memorySizeInMB,
      gcpOverallLowest?.field || '',
      gcpOverallLowest?.value || 0,
      operatingSystem,
    )
  }

  private async findBestPriceAwsRds(
    sourceType: any,
    mappedRegion: Record<string, string>,
    databaseEngine: string,
    databaseEdition: string,
    licenseModel: string,
    deploymentOption: string,
    paymentType: SkuPaymentType,
    currency: string = 'USD',
  ): Promise<ProviderComparisonResult> {
    try {
      const awsRdsTypes = await this.findMatchingAwsRdsTypes(
        sourceType,
        mappedRegion.AWS,
      )

      const includeSimilarTypes = false
      const rdsInstances = includeSimilarTypes
        ? awsRdsTypes.map((t) => t.instanceType)
        : [sourceType.instanceType]

      if (rdsInstances.length === 0) {
        return this.createProviderComparisonResult(
          CloudProvider.AWS,
          '',
          mappedRegion.AWS || '',
          0,
          0,
          'OnDemand',
          0,
          '',
          databaseEngine,
        )
      }

      const allRdsPricingData = await fetchAwsRdsPricingDataFromDb(
        this.prisma,
        rdsInstances,
        mappedRegion.AWS,
        databaseEngine,
        licenseModel,
        deploymentOption,
      )

      const rdsOverallLowest = this.findLowestPricedInstance(allRdsPricingData)

      return this.createProviderComparisonResult(
        CloudProvider.AWS,
        rdsOverallLowest?.instanceType || sourceType.instanceType || '',
        rdsOverallLowest?.region || mappedRegion.AWS || '',
        sourceType.processorVCPUCount || 0,
        sourceType.memorySizeInMB || 0,
        rdsOverallLowest?.field || 'OnDemand',
        rdsOverallLowest?.value || 0,
        '',
        databaseEngine,
      )
    } catch (error) {
      this.logger.error('Error finding best price AWS RDS:', error)
      return this.createProviderComparisonResult(
        CloudProvider.AWS,
        '',
        mappedRegion.AWS || '',
        0,
        0,
        'OnDemand',
        0,
        '',
        databaseEngine,
      )
    }
  }

  /**
   * Find matching Azure VM types based on source type
   * @param sourceType Source VM/instance type
   * @returns Matching Azure VM types
   */
  private async findMatchingAzureVmTypes(sourceType: any) {
    return this.prisma.exportAzureVmTypes.findMany({
      where: {
        numberOfCores: Number(
          sourceType.numberOfCores || sourceType.processorVCPUCount,
        ),
        memoryInMB: Number(sourceType.memoryInMB || sourceType.memorySizeInMB),
      },
      select: { vmName: true },
    })
  }

  private async findMatchingAwsEc2Types(sourceType: any, awsRegion: string) {
    // Both vCPUs and memory are Int fields for AWS EC2
    const vCPUs = Number(sourceType.processorVCPUCount || sourceType.numberOfCores)
    const memoryValue = sourceType.memoryInMB || sourceType.memorySizeInMB
    const memoryMB = Number(memoryValue)

    return this.prisma.exportAwsEc2Types.findMany({
      where: {
        processorVCPUCount: vCPUs,
        memorySizeInMB: memoryMB,
        regions: { has: awsRegion },
      },
      select: { instanceType: true },
    })
  }

  private async findMatchingGcpComputeTypes(
    sourceType: any,
    gcpRegion: string,
  ) {
    // vCPUs is Int, but memory is BigInt for GCP Compute
    const vCPUs = Number(sourceType.processorVCPUCount || sourceType.numberOfCores)
    const memoryValue = sourceType.memoryInMB || sourceType.memorySizeInMB

    // GCP uses BigInt for memorySizeInMB — ensure proper type
    const memoryMB = typeof memoryValue === 'bigint'
      ? memoryValue
      : BigInt(memoryValue)

    return this.prisma.exportGcpComputeTypes.findMany({
      where: {
        processorVCPUCount: vCPUs,
        memorySizeInMB: memoryMB,
        regions: { has: gcpRegion },
      },
      select: { instanceType: true },
    })
  }

  private async findMatchingAwsRdsTypes(sourceType: any, awsRegion: string) {
    const vCPUs = Number(sourceType.processorVCPUCount)
    const memoryValue = sourceType.memorySizeInMB
    const memoryMB = Number(memoryValue)

    return this.prisma.exportAwsRdsTypes.findMany({
      where: {
        processorVCPUCount: vCPUs,
        memorySizeInMB: memoryMB,
        regions: { has: awsRegion },
      },
      select: { instanceType: true },
    })
  }

  private async fetchAzureVmType(vmName: string) {
    return this.prisma.exportAzureVmTypes.findFirst({
      where: { vmName },
    })
  }

  private async fetchAwsEc2Type(instanceType: string) {
    return this.prisma.exportAwsEc2Types.findFirst({
      where: { instanceType },
    })
  }

  private async fetchGcpComputeType(instanceType: string) {
    return this.prisma.exportGcpComputeTypes.findFirst({
      where: { instanceType },
    })
  }

  private async fetchAwsRdsType(instanceType: string) {
    return this.prisma.exportAwsRdsTypes.findFirst({
      where: { instanceType },
    })
  }

  private createProviderComparisonResult(
    provider: CloudProvider,
    name: string,
    regionId: string,
    vCPUs: number,
    memoryInMB: number,
    paymentType: string,
    pricePerHour: number,
    operatingSystem?: string,
    databaseEngine?: string,
  ): ProviderComparisonResult {
    return {
      provider,
      name,
      regionId,
      vCPUs: name ? Number(vCPUs) : 0,
      memoryInMB: name ? Number(memoryInMB) : 0,
      paymentType,
      pricePerHour,
      pricePerMonth: calculatePrice(pricePerHour, SkuTimeOption.MONTH),
      operatingSystem,
      databaseEngine,
    }
  }

  private handleProviderChangesError(
    providerType: string,
    error: Error,
    logMessage: string,
  ): never {
    this.logger.error(`${logMessage}: ${JSON.stringify(error)}`)
    throw new InternalServerErrorException(error.message)
  }

  private findLowestPricedInstance(pricingData: Record<string, any>): {
    instanceType: string
    value: number
    region: string
    operatingSystem: string
    field: string
  } | null {
    let lowestPriced = null

    for (const [instanceType, prices] of Object.entries(pricingData)) {
      const smallestPrice = findSmallestPrice(prices)

      if (smallestPrice) {
        const candidateLowest = {
          ...smallestPrice,
          instanceType,
        }

        if (!lowestPriced || candidateLowest.value < lowestPriced.value) {
          lowestPriced = candidateLowest
        }
      }
    }

    return lowestPriced
  }

  /**
   * Save SKU recommendations to the database
   * This function analyzes SKUs and saves recommendations to the database
   */
  async saveSkuRecommendations(
    orgId: number,
    provider: CloudProvider,
    serviceType?: SkuServiceType,
  ): Promise<void> {
    const operationTag = `[SKU-Recommendation][${provider}][${
      serviceType || 'ALL'
    }][Org:${orgId}]`
    const startTime = Date.now()

    try {
      this.logger.log(`${operationTag} Fetching SKU explorer results...`)

      const skuExplorerDto = {
        provider,
        serviceType,
        filter: { timeOption: SkuTimeOption.MONTH },
        orderBy: {},
        skip: null,
        take: null,
        isFetchAll: true,
      }

      const skus = await this.getSkuExplorer(orgId, skuExplorerDto)
      const skuNodes = skus.nodes as SkuNode[]

      this.logger.log(`${operationTag} Retrieved ${skuNodes.length} SKUs.`)

      const regionRecommendations = []
      const providerRecommendations = []
      const platformRecommendations = []

      const BATCH_SIZE = 100
      const DELAY_BETWEEN_BATCHES = 2000
      const apiCache = {
        region: new Map(),
        provider: new Map(),
        platform: new Map(),
      }

      for (let i = 0; i < skuNodes.length; i += BATCH_SIZE) {
        const batchIndex = Math.floor(i / BATCH_SIZE) + 1
        const totalBatches = Math.ceil(skuNodes.length / BATCH_SIZE)
        const batch = skuNodes.slice(i, i + BATCH_SIZE)

        this.logger.log(
          `${operationTag} Processing batch ${batchIndex}/${totalBatches} (size: ${batch.length})`,
        )

        for (const sku of batch) {
          const {
            provider,
            integrationId,
            id,
            resourceName,
            instanceType = sku.vmName,
            regionId,
            cloudId,
            serviceType: skuServiceType,
          } = sku
          const resourceId = id?.toString()

          const currentPrice = sku.instancePrice || sku.linuxPrice || 0
          const resolvedServiceType = skuServiceType || serviceType

          const defaultDto = createServiceSpecificDto(
            provider,
            resolvedServiceType,
            instanceType,
            regionId,
          )

          const regionCacheKey = JSON.stringify({
            provider,
            serviceType: resolvedServiceType,
            defaultDto,
          })
          const providerCacheKey = JSON.stringify({
            provider,
            serviceType: resolvedServiceType,
            defaultDto,
          })
          const platformCacheKey = JSON.stringify({
            provider,
            serviceType: resolvedServiceType,
            defaultDto,
          })

          try {
            // REGION
            let regionChanges = apiCache.region.get(regionCacheKey)
            if (!regionChanges) {
              regionChanges = await this.getRegionChanges(
                provider,
                resolvedServiceType,
                defaultDto,
              )
              apiCache.region.set(regionCacheKey, regionChanges)
              this.logger.debug(
                `${operationTag} [Region] Fetched changes for ${instanceType}`,
              )
            } else {
              this.logger.debug(
                `${operationTag} [Region] Using cached changes for ${instanceType}`,
              )
            }

            if (regionChanges?.results?.length) {
              const best = regionChanges.results.reduce((min, curr) =>
                curr.instancePrice < min.instancePrice ? curr : min,
              )
              const savings = currentPrice - best.instancePrice
              if (savings > 0 && best.instancePrice > 0) {
                regionRecommendations.push({
                  cloudId,
                  instanceType,
                  resourceId,
                  resourceName,
                  currentRegion: regionId,
                  currentPrice,
                  recommendedRegion: best.regionId,
                  recommendedPrice: best.instancePrice,
                  savings,
                  savingsPercentage: (savings / currentPrice) * 100,
                  provider,
                  serviceType: resolvedServiceType,
                  orgId,
                  integrationId: +integrationId,
                })
              }
            }

            // PROVIDER
            let providerChanges = apiCache.provider.get(providerCacheKey)
            if (!providerChanges) {
              providerChanges = await this.getProviderChanges(
                provider,
                resolvedServiceType,
                defaultDto,
              )
              apiCache.provider.set(providerCacheKey, providerChanges)
              this.logger.debug(
                `${operationTag} [Provider] Fetched changes for ${instanceType}`,
              )
            } else {
              this.logger.debug(
                `${operationTag} [Provider] Using cached changes for ${instanceType}`,
              )
            }

            if (providerChanges?.results?.length) {
              const best = providerChanges.results.reduce((min, curr) =>
                curr.pricePerMonth > 0 && curr.pricePerMonth < min.pricePerMonth
                  ? curr
                  : min,
              )
              const savings = currentPrice - best.pricePerMonth
              if (savings > 0 && best.pricePerMonth > 0) {
                providerRecommendations.push({
                  cloudId,
                  instanceType,
                  resourceId,
                  resourceName,
                  currentProvider: provider,
                  currentPrice,
                  recommendedProvider: best.provider,
                  recommendedInstance: best.name,
                  recommendedPrice: best.pricePerMonth,
                  savings,
                  savingsPercentage: (savings / currentPrice) * 100,
                  serviceType: resolvedServiceType,
                  orgId,
                  integrationId: +integrationId,
                })
              }
            }

            // PLATFORM
            let platformChanges = apiCache.platform.get(platformCacheKey)
            if (!platformChanges) {
              platformChanges = await this.getPlatformChanges(
                provider,
                resolvedServiceType,
                defaultDto,
              )
              apiCache.platform.set(platformCacheKey, platformChanges)
              this.logger.debug(
                `${operationTag} [Platform] Fetched changes for ${instanceType}`,
              )
            } else {
              this.logger.debug(
                `${operationTag} [Platform] Using cached changes for ${instanceType}`,
              )
            }

            if (platformChanges?.results?.length) {
              const best = platformChanges.results.reduce((min, curr) =>
                curr.price < min.price ? curr : min,
              )
              const savings = currentPrice - best.price
              if (savings > 0 && best.price > 0) {
                platformRecommendations.push({
                  cloudId,
                  instanceType,
                  resourceId,
                  resourceName,
                  currentPlatform: instanceType,
                  currentPrice,
                  recommendedPlatform: best.name,
                  processor: best.processor,
                  recommendedPrice: best.price,
                  savings,
                  savingsPercentage: (savings / currentPrice) * 100,
                  provider,
                  serviceType: resolvedServiceType,
                  orgId,
                  integrationId: +integrationId,
                })
              }
            }
          } catch (err) {
            this.logger.error(
              `${operationTag} Error processing SKU ${instanceType}: ${err.message}`,
              err.stack,
            )
          }
        }

        if (i + BATCH_SIZE < skuNodes.length) {
          this.logger.log(
            `${operationTag} Finished batch ${batchIndex}. Sleeping for ${
              DELAY_BETWEEN_BATCHES / 1000
            }s...`,
          )
          await new Promise((res) => setTimeout(res, DELAY_BETWEEN_BATCHES))
        }
      }

      await this.prisma.$transaction(
        async (tx) => {
          await tx.skuRegionRecommendation.deleteMany({
            where: { orgId, provider, serviceType },
          })
          await tx.skuProviderRecommendation.deleteMany({
            where: { orgId, currentProvider: provider, serviceType },
          })
          await tx.skuPlatformRecommendation.deleteMany({
            where: { orgId, provider, serviceType },
          })

          if (regionRecommendations.length) {
            this.logger.log(
              `${operationTag} Saving ${regionRecommendations.length} region recommendations...`,
            )
            await tx.skuRegionRecommendation.createMany({
              data: regionRecommendations,
            })
          }

          if (providerRecommendations.length) {
            this.logger.log(
              `${operationTag} Saving ${providerRecommendations.length} provider recommendations...`,
            )
            await tx.skuProviderRecommendation.createMany({
              data: providerRecommendations,
            })
          }

          if (platformRecommendations.length) {
            this.logger.log(
              `${operationTag} Saving ${platformRecommendations.length} platform recommendations...`,
            )
            await tx.skuPlatformRecommendation.createMany({
              data: platformRecommendations,
            })
          }

          this.logger.log(
            `${operationTag} All recommendations saved in a single transaction.`,
          )
        },
        {
          maxWait: 30000,
          timeout: 300000,
        },
      )

      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1)
      this.logger.log(`${operationTag} Completed in ${elapsed}s.`)
    } catch (err) {
      this.logger.error(
        `${operationTag} Failed to save SKU recommendations: ${err.message}`,
        err.stack,
      )
      throw new InternalServerErrorException(err.message)
    }
  }

  async getSkuRecommendationCards(
    user: CurrentUserInterface,
    dto: SkuRecommendationCardsDto,
  ): Promise<SkuRecommendationCards> {
    try {
      const { orgId } = user
      const { provider, serviceType } = dto

      const regionWhereClause = {
        orgId,
        provider,
        ...(serviceType && { serviceType }),
      }
      const providerWhereClause = {
        orgId,
        currentProvider: provider,
        ...(serviceType && { serviceType }),
      }
      const platformWhereClause = {
        orgId,
        provider,
        ...(serviceType && { serviceType }),
      }

      // Get recommendations from database
      const [
        regionRecommendations,
        providerRecommendations,
        platformRecommendations,
      ] = await Promise.all([
        this.prisma.skuRegionRecommendation.findMany({
          where: regionWhereClause,
        }),
        this.prisma.skuProviderRecommendation.findMany({
          where: providerWhereClause,
        }),
        this.prisma.skuPlatformRecommendation.findMany({
          where: platformWhereClause,
        }),
      ])

      const skuRecommendations = {
        regionChange: {
          recommendations: regionRecommendations.length,
          potentialSavings: regionRecommendations.reduce(
            (total, rec) => total + rec.savings,
            0,
          ),
        },
        providerChange: {
          recommendations: providerRecommendations.length,
          potentialSavings: providerRecommendations.reduce(
            (total, rec) => total + rec.savings,
            0,
          ),
        },
        platformChange: {
          recommendations: platformRecommendations.length,
          potentialSavings: platformRecommendations.reduce(
            (total, rec) => total + rec.savings,
            0,
          ),
        },
      } as unknown as SkuRecommendationCards

      // Return recommendations summary
      return skuRecommendations
    } catch (error) {
      this.logger.error(
        `Failed to get SKU recommendation cards: ${error.message}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  /**
   * Get a paginated list of SKU recommendations filtered by type and provider
   */
  async getSkuRecommendationsList(
    user: CurrentUserInterface,
    dto: GetSkuRecommendationsListDto,
  ): Promise<SkuRecommendationsListResponse> {
    try {
      const { orgId } = user
      const {
        type,
        provider,
        serviceType,
        skip = 0,
        take = 10,
        orderBy = 'savings',
        orderDirection = OrderDirection['desc'],
      } = dto

      // Base where clause
      const whereClause = { orgId }
      let query

      // Build query based on recommendation type
      if (type === SkuRecommendationType.REGION_CHANGE) {
        if (provider) whereClause['provider'] = provider
        if (serviceType) whereClause['serviceType'] = serviceType
        query = {
          where: whereClause,
          skip,
          take,
          orderBy: { [orderBy]: orderDirection },
        }
        const recommendations =
          await this.prisma.skuRegionRecommendation.findMany(query)
        return {
          regionRecommendations:
            await PaginationUtils.buildPaginated<SkuRegionRecommendation>(
              this.prisma.skuRegionRecommendation,
              recommendations,
              query,
            ),
        }
      }

      if (type === SkuRecommendationType.PROVIDER_CHANGE) {
        if (provider) whereClause['currentProvider'] = provider
        if (serviceType) whereClause['serviceType'] = serviceType
        query = {
          where: whereClause,
          skip,
          take,
          orderBy: { [orderBy]: orderDirection.toLowerCase() },
        }
        const recommendations =
          await this.prisma.skuProviderRecommendation.findMany(query)
        return {
          providerRecommendations:
            await PaginationUtils.buildPaginated<SkuProviderRecommendation>(
              this.prisma.skuProviderRecommendation,
              recommendations,
              query,
            ),
        }
      }

      if (type === SkuRecommendationType.PLATFORM_CHANGE) {
        if (provider) whereClause['provider'] = provider
        if (serviceType) whereClause['serviceType'] = serviceType
        query = {
          where: whereClause,
          skip,
          take,
          orderBy: { [orderBy]: orderDirection.toLowerCase() },
        }
        const recommendations =
          await this.prisma.skuPlatformRecommendation.findMany(query)

        return {
          platformRecommendations:
            await PaginationUtils.buildPaginated<SkuPlatformRecommendation>(
              this.prisma.skuPlatformRecommendation,
              recommendations,
              query,
            ),
        }
      }

      throw new BadRequestException('Invalid recommendation type')
    } catch (error) {
      this.logger.error(
        `Failed to get SKU recommendations list: ${error.message}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  private getSkuChangeHandler(
    changeType: 'region' | 'provider' | 'platform',
    provider: CloudProvider,
    serviceType: string,
  ): ((dto: any) => any) | null {
    const changeHandlers: Record<
      'region' | 'provider' | 'platform',
      Partial<Record<CloudProvider, Record<string, (dto: any) => any>>>
    > = {
      region: {
        [CloudProvider.AWS]: {
          RDS: (dto) => this.getSkuAwsRdsRegionChanges(dto),
          EC2: (dto) => this.getSkuAwsEc2RegionChanges(dto),
        },
        [CloudProvider.AZURE]: {
          VM: (dto) => this.getSkuAzureVmRegionChanges(dto),
        },
        [CloudProvider.GCP]: {
          COMPUTE: (dto) => this.getSkuGcpComputeRegionChanges(dto),
        },
      },
      provider: {
        [CloudProvider.AWS]: {
          RDS: (dto) => this.getSkuAwsRdsProviderChanges(dto),
          EC2: (dto) => this.getSkuAwsEc2ProviderChanges(dto),
        },
        [CloudProvider.AZURE]: {
          VM: (dto) => this.getSkuAzureVmProviderChanges(dto),
        },
        [CloudProvider.GCP]: {
          COMPUTE: (dto) => this.getSkuGcpComputeProviderChanges(dto),
        },
      },
      platform: {
        [CloudProvider.AWS]: {
          RDS: (dto) => this.getSkuAwsRdsPlatformChanges(dto),
          EC2: (dto) => this.getSkuAwsEc2PlatformChanges(dto),
        },
        [CloudProvider.AZURE]: {
          VM: (dto) => this.getSkuAzureVmPlatformChanges(dto),
        },
        [CloudProvider.GCP]: {
          COMPUTE: (dto) => this.getSkuGcpComputePlatformChanges(dto),
        },
      },
    }

    return changeHandlers[changeType]?.[provider]?.[serviceType] ?? null
  }

  private executeChange(
    changeType: 'region' | 'provider' | 'platform',
    provider: CloudProvider,
    serviceType: string,
    defaultDto: any,
  ) {
    const handler = this.getSkuChangeHandler(changeType, provider, serviceType)
    if (!handler) {
      throw new BadRequestException(
        `Unsupported provider '${provider}' or service '${serviceType}' for ${changeType} changes`,
      )
    }
    return handler(defaultDto)
  }

  private getRegionChanges(
    provider: CloudProvider,
    serviceType: string,
    defaultDto: any,
  ) {
    return this.executeChange('region', provider, serviceType, defaultDto)
  }

  private getProviderChanges(
    provider: CloudProvider,
    serviceType: string,
    defaultDto: any,
  ) {
    return this.executeChange('provider', provider, serviceType, defaultDto)
  }

  private getPlatformChanges(
    provider: CloudProvider,
    serviceType: string,
    defaultDto: any,
  ) {
    return this.executeChange('platform', provider, serviceType, defaultDto)
  }

}
