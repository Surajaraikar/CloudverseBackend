import { CostDailyService } from './../cloud-cost/cost-daily/cost-daily.service'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { CronicleJobModel } from '../job-schedule/entities/cronicle-job.model'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import { DatabricksCredentialsInterface } from '@common/interfaces/databricks'
import pLimit from 'p-limit'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { CreateIntegrationInput } from './dto/create-integration.input'
import { PrismaService } from '../prisma/prisma.service'
import {
  CloudProvider,
  Integration,
  IntegrationMethod,
  IntegrationStatus,
  IntegrationType,
  JobInfo,
  JobStatus,
  PerformanceMetricsTypeEnum,
  Prisma,
  ResourceCategory,
  ResourceType,
} from '@prisma/client'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { GcpConfigsInterface } from '@common/interfaces/gcp-configs.interface'
import { InfoMessage } from '@common/constants/info-message.constant'
import { FindFirstIntegrationArgs } from '@generated/prisma-nestjs-graphql/integration/find-first-integration.args'
import { JobInfoService } from '../job-info/job-info.service'
import { CloudResourcesService } from '../cloud-resources/cloud-resources.service'
import {
  LIST_RESOURCE_CATEGORY_DISPLAY,
  LIST_RESOURCE_TYPE_DISPLAY,
} from '@common/constants/resource-type.constant'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { CloudAuthService } from '../cloud-auth/cloud-auth.service'
import { JobOutput } from '@common/dtos/job.ouput'
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq'
import { DiscoveryJobDto, QueueJobPatternEnum } from './dto/discover-job.dto'
import { QueueService } from '../queue/queue.service'
import { CloudCostService } from '@modules/cloud-cost/cloud-cost.service'
import {
  DiscoveryResponseInterface,
  ScheduleJobStatusEnum,
} from './dto/sync-response.dto'
import {
  ArrayUtils,
  AzureUtils,
  CryptoUtils,
  HttpUtils,
  PrismaUtils,
  RedisCacheUtils,
  TimerUtils,
  TokenUtil,
} from '../../utils'
import { MultipleIntegration } from './entities/multiple-integration.entity'
import { JobScheduleService } from '../job-schedule/job-schedule.service'
import { IntegrationUpdateInput } from '@generated/prisma-nestjs-graphql/integration/integration-update.input'
import { UpdateIntegrationInputDto } from './dto/update-integration.input'
import { FindManyIntegrationDto } from './dto/find-many-integration.dto'
import { ScheduleEventTypeEnum } from '../queue/dto/queue-response-message.interface'
import { CostResponseMessageInterface } from '../cloud-cost/dto/cost-response-message.interface'
import { GcpCredentialsDto } from '@common/dtos/gcp-credentials.dto'
import { CreateManyIntegrationsInput } from './dto/create-many-integrations.input'
import { CreateManyIntegrationsOutput } from './dto/create-many-integrations.output'
import { AuditLogService } from '../audit-log/audit-log.service'
import { RecommendationsService } from '../recommendations/recommendations.service'
import { InsightsService } from '../recommendations/insights/insights.service'
import { ResourceMetricsService } from '../resource-metrics/resource-metrics.service'
import { SyncPerformanceMetricsOptionsDto } from '../resource-metrics/dto/sync-peformance-metrics-options.dto'
import { IEventPublish } from '@common/interfaces/event.interface'
import { SyncFlowTypesEnum } from './constants/sync-flow-types.enum'
import { StatisticService } from '../statistic/statistic.service'
import { CronicleJobConfigFactory } from './factories/cronicle-job-config.factory'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import moment from 'moment'
import { google as googleapis } from 'googleapis'
import { SecurityService } from '../security/security.service'
import { ProductMappingService } from '@modules/product-mapping/product-mapping.service'
import {
  CACHE_KEY_ASSET_MAPPING_REGION,
  CACHE_KEY_INTEGRATION_DATA_FOR_SETUP_WIZARD,
  CACHE_LIST_INTEGRATIONS,
} from '@common/constants/redis-cache-key.constants'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service'
import {
  STATISTIC_JOB_HOUR_START,
  STATISTIC_JOB_MINUTE_START,
} from '@common/constants/job-run-by-system.constant'
import { DataFilterService } from '../data-filter/data-filter.service'
import { FindAllIntegrationForSetupWizardDto } from './dto/find-all-for-setup-wizard.dto'
import {
  FindAllIntegrationForSetupWizardOutput,
  IntegrationSetupWizardDatum,
} from './dto/find-all-for-setup-wizard.output'
import { ResourceCategoryTypesEnum } from '@common/enums/resource-category-types.enum'
import { CostTypesEnum } from '@common/enums/cost-types.enum'
import { SetupWizardIntegrationDataTypeEnum } from '@common/enums/setup-wizard-integration-data.enum'
import _ from 'lodash'
import { CostDailyCreateManyInput } from '@generated/prisma-nestjs-graphql/cost-daily/cost-daily-create-many.input'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { RESOURCE_CATEGORY_IDS } from '@common/constants/data-seed.constant'
import { K8sClusterService } from '@modules/cloud-resources/container/k8s-cluster/k8s-cluster.service'

import { ThresholdObservationService } from '@modules/custom-recommendations/threshold-observation/threshold-observation.service'
import { CustomRecommendationGenerationService } from '@modules/custom-recommendation-generation/custom-recommendation-generation.service'
import { FilterTypeEnum } from '../../common/enums/filter-types.enum'
import { VALID_INTEGRATION_WHERE } from '@common/constants/queries/integration.query'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import {
  AccountSettingOverview,
  AccountSettingOverviewProvider,
} from './dto/account-overview.dto'
import { CloudProvider as CloudProviderEnum } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ManageStatus } from '@common/constants/resource-status.constant'
import { IntegrationSafeOutput } from '../../common/dtos/integration-safe.output'
import { K8sPrismaService } from '@modules/prisma/k8s.prisma.service'
import { CurrencyUnit } from '../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { GcpProjectInterface } from '../../common/interfaces/gcp/project.interface'
import { GcpCredentialBody } from '../../common/interfaces/gcp/credentials.interface'
import { SnapshotCommonServiceService } from '@modules/snapshot-common-service/snapshot-common-service.service'
import { SnapshotProductService } from '@modules/snapshot-product/snapshot-product.service'
import { randomBytes } from 'node:crypto'
import { DATE_FORMAT, DURATION } from '@common/constants/time.constant'
import { DateRange } from '@common/entities/date-range.entity'
import { SharedService } from '@modules/shared/shared.service'
import DataBricksUtils from '../../utils/databricks.utils'
import AwsKmsUtils from '../../utils/aws.kms.utils'
import { OracleCredentialsInterface } from '@common/interfaces/oci/oci-credentials.interface'
import IntegrationUtils from '@utils/integration.utils'
import CurUtils from '../../utils/cur.utils'
import NumberUtils from '../../utils/number.utils'
import { MigrateAllIntegrationsAccessesDto } from './dto/migrate-all-integrations-accesses.dto'
import { SubOrganizationService } from '@modules/sub-organization/sub-organization.service'
import { CommonCostAllocationService } from '../financial-management/common-cost-allocation/common-cost-allocation.service'

@Injectable()
export class IntegrationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly k8sPrisma: K8sPrismaService,
    private readonly cloudAuthService: CloudAuthService,
    private cloudResourcesService: CloudResourcesService,
    private jobInfoService: JobInfoService,
    private readonly queueService: QueueService,
    private cloudCostService: CloudCostService,
    private readonly jobScheduleService: JobScheduleService,
    private readonly auditLogService: AuditLogService,
    private readonly recommendationsService: RecommendationsService,
    private readonly recommenderInsight: InsightsService,
    private readonly resourceMetricsService: ResourceMetricsService,
    private readonly statisticService: StatisticService,
    private readonly jobFactory: CronicleJobConfigFactory,
    private readonly securityService: SecurityService,
    private readonly productMappingService: ProductMappingService,
    private readonly redisCacheService: RedisCacheService,
    private readonly dataFilterService: DataFilterService,
    private readonly k8sClusterService: K8sClusterService,
    private readonly thresholdObservationService: ThresholdObservationService,
    private readonly customRecommendationGenerationService: CustomRecommendationGenerationService,
    private readonly costDailyService: CostDailyService,
    private readonly snapshotCommonServiceService: SnapshotCommonServiceService,
    private readonly snapshotProductService: SnapshotProductService,
    private readonly sharedService: SharedService,
    private readonly subOrganizationService: SubOrganizationService,
    private readonly commonCostAllocatonSevice: CommonCostAllocationService,
  ) {}

  private readonly logger = new Logger(this.constructor.name)

  checkSyncFlowType(
    method: IntegrationMethod,
    provider: CloudProvider,
  ): SyncFlowTypesEnum {
    if (provider === CloudProvider.GCP || provider === CloudProvider.AZURE) {
      return SyncFlowTypesEnum.SYNC_NOW
    }
    if (provider === CloudProvider.DATABRICKS) {
      return SyncFlowTypesEnum.WAIT_FOR_CALL_BACK
    }
    if (method === IntegrationMethod.USER_IDENTITY) {
      return SyncFlowTypesEnum.SYNC_NOW
    }
    return SyncFlowTypesEnum.WAIT_FOR_CALL_BACK
  }

  async createAndAutoDiscovery(
    orgId: number,
    userId: number,
    dto: CreateIntegrationInput,
    orgName?: string,
    isSyncNow?: boolean,
  ): Promise<Integration> {
    // Create integration
    const integration = await this.create(orgId, userId, dto)

    /**
     * USER_IDENTITY method (user provides key and secret) has sufficient information
     * to check permission and start sync flow. As well as GCP.
     *
     * AWS, AZURE, DO ADMIN_IDENTITY method waits for a callback from cloud.
     * Check access waits for callback, which is listened through endpoint `callbackIntegration`
     *
     * Sync flow waits for check access completion, time interval starts at endpoint
     * get Service Account: `serviceAccount`
     */
    const flowType = this.checkSyncFlowType(
      dto.integrationMethod,
      integration.provider,
    )

    if (isSyncNow || flowType === SyncFlowTypesEnum.SYNC_NOW) {
      // trigger auto discovery
      this.triggerAutoDiscovery(orgId, userId, integration.id, orgName).catch(
        (err) => this.logger.error(err),
      )
    }
    return integration
  }

  async createAndAutoDiscoveryMany(
    orgId: number,
    userId: number,
    dto: CreateManyIntegrationsInput,
    orgName?: string,
    parentId?: number,
  ): Promise<CreateManyIntegrationsOutput> {
    let newDtos: CreateIntegrationInput[]

    switch (dto.provider) {
      case CloudProvider.GCP:
        newDtos = await this.transformGCPIntegrationData(orgId, dto)
        break
      case CloudProvider.AZURE:
        newDtos = await this.transformAzureIntegrationData(dto)
        break
      case CloudProvider.DATABRICKS:
        newDtos = await this.transformDatabricksIntegrationData(parentId, dto)
        break
      default:
        newDtos = []
    }
    this.createMultipleIntegration(newDtos, orgId, orgName, userId).catch(
      (e) => {
        this.logger.error(e)
      },
    )

    if (dto.provider === CloudProvider.GCP) {
      const cred = await new googleapis.auth.GoogleAuth().getCredentials()
      return {
        message: 'Job created.',
        serviceAccount: cred.client_email,
      }
    }
    return {
      message: 'Job created.',
    }
  }

  async triggerCheckingDatabricksAccount(
    orgId?: number,
    integrationId?: number,
  ) {
    const integrations = await this.prisma.integration.findMany({
      where: {
        id: integrationId ? integrationId : undefined,
        orgId: orgId ?? undefined,
        isDeleted: false,
        status: IntegrationStatus.PENDING,
      },
      select: {
        name: true,
        integrationMethod: true,
        id: true,
        provider: true,
        credentials: true,
        userId: true,
        orgId: true,
      },
    })
    this.logger.debug(`Databricks account to check: ${integrations.length}`)
    for (const integration of integrations) {
      const { id, ...dto } = integration
      try {
        const isConnected = await this.cloudAuthService.checkAccess(
          integration.orgId,
          integration.userId,
          id,
        )
        if (isConnected) {
          this.logger.log(`Databricks account ${id} successfully connected`)
          await this.createAndAutoDiscoveryMany(
            integration.orgId,
            integration.userId,
            dto,
            integration.orgId.toString(), // orgName
            id,
          )
        }
      } catch (e) {
        this.logger.error(e)
      }
    }
  }

  async transformGCPIntegrationData(
    orgId: number,
    dto: CreateManyIntegrationsInput,
  ): Promise<CreateIntegrationInput[]> {
    const billingAccountId = dto.variant.billingAccountId
    let credential: GcpCredentialBody = {}
    try {
      credential = await new googleapis.auth.GoogleAuth().getCredentials()
    } catch (e) {
      this.logger.error(
        `Failed to get CloudVerse GCP credential, please check in backend, err: ${JSON.stringify(
          e,
        )}`,
      )
    }
    const { client_email, private_key } = credential
    let projectInfo: { [key: string]: GcpProjectInterface } = {}
    if (client_email && private_key) {
      const datasetName = dto.variant?.datasetName
      const billingProjectId = dto.variant?.billingProjectId
      try {
        projectInfo = await this.cloudAuthService.getProjectInfoMapping(
          orgId,
          { client_email, private_key },
          billingAccountId,
          datasetName,
          billingProjectId,
        )
      } catch (e) {
        this.logger.warn(`Failed to get projectInfo, err: ${e}`)
      }
    }
    return dto.variant.projectIds.map((projectId) => {
      const projectName = projectInfo[projectId]?.name
      return {
        ...dto,
        name: projectName
          ? `${dto.name}-${projectName}`
          : `${dto.name}-${projectId}`,
        variant: {
          ...dto.variant,
          projectId,
        },
        parentName: dto.name,
      }
    })
  }

  async transformAzureIntegrationData(
    dto: CreateManyIntegrationsInput,
  ): Promise<CreateIntegrationInput[]> {
    const {
      billingAccountId,
      clientId,
      clientSecret,
      tenantId,
      subscriptionId,
    } = dto.variant
    const credentials = {
      tenantId: tenantId,
      clientId,
      clientSecret,
      subscriptionId,
    }
    if (!clientId || !clientSecret) {
      credentials.clientId = process.env.AZURE_CLIENT_ID
      credentials.clientSecret = process.env.AZURE_CLIENT_SECRET
    }
    // TODO: Add cache here
    const res = await AzureUtils.fetchAzureSubscription(
      credentials,
      billingAccountId,
    )
    const subscriptionMapping = {}
    res.forEach((item) => {
      subscriptionMapping[item.subscriptionId] = item.subscriptionName
    })
    return dto.variant.projectIds.map((projectId) => {
      const subscriptionName = subscriptionMapping[projectId]
      return {
        ...dto,
        name: subscriptionName
          ? `${dto.name}-${subscriptionName}`
          : `${dto.name}-${projectId}`,
        variant: {
          ...dto.variant,
          projectId,
        },
        credentials: {
          ...credentials,
          subscriptionId: projectId,
        },
        parentName: dto.name,
      }
    })
  }

  async transformDatabricksIntegrationData(
    parentId: number,
    dto: CreateManyIntegrationsInput,
  ): Promise<CreateIntegrationInput[]> {
    // credentials in dto is raw data and it need to be decrypted
    const decryptedCredentials = (await AwsKmsUtils.decryptKey(
      dto.credentials,
    )) as DatabricksCredentialsInterface
    const { prefix } = decryptedCredentials as DatabricksCredentialsInterface
    const workspaceIds = await DataBricksUtils.getWorkspaceIdFromS3(prefix)
    this.logger.log(`Databricks workspaceIds: ${workspaceIds}`)

    const childIntegrations = []
    for (const workspaceId of workspaceIds) {
      // We don't need to encrypt credentials here, because it will be encrypted in create method
      childIntegrations.push({
        ...dto,
        name: `Workspace ID: ${workspaceId}`,
        credentials: {
          ...decryptedCredentials,
          workspaceId,
        },
        parentName: dto.name,
        parentId,
      })
    }
    return childIntegrations
  }

  async createMultipleIntegration(
    integrationInfos: CreateIntegrationInput[],
    orgId: number,
    orgName: string,
    userId: number,
  ) {
    for (const createOneDto of integrationInfos) {
      // We need to trigger auto discovery for each integration databricks
      const isSyncNow = createOneDto.provider === CloudProvider.DATABRICKS
      this.createAndAutoDiscovery(
        orgId,
        userId,
        createOneDto,
        orgName,
        isSyncNow,
      ).catch((e) => this.logger.error(e))
      await TimerUtils.sleep(30 * 1000) // 30s
    }
  }

  private async create(
    orgId: number,
    userId: number,
    dto: CreateIntegrationInput,
  ) {
    // update isWatchedDemo to true
    await this.checkAndSetWatchedDemoByOrganizationId(orgId)

    const { integrationMethod } = dto
    // Get new data transfer object by integration method
    const newDto =
      integrationMethod === IntegrationMethod.USER_IDENTITY
        ? await this.getUserIdentityParams(dto)
        : await this.getAdminIdentityParams(dto)

    const { provider, cloudIdentity } = newDto

    /**
     * Start - check cloud identity exists
     */

    if (
      integrationMethod === IntegrationMethod.USER_IDENTITY ||
      provider === CloudProvider.GCP ||
      provider === CloudProvider.AZURE
    ) {
      const check = await this.cloudAuthService.isCloudIdentityExists(
        orgId,
        cloudIdentity,
        provider,
      )

      if (check) {
        throw new BadRequestException(ErrorMessage.INTEGRATION_ALREADY_EXISTS)
      }
    }

    /**
     * End - check cloud identity exists
     */

    try {
      // Save integration to the database
      const result = await this.prisma.integration.create({
        data: {
          ...newDto,
          orgId,
          userId,
        },
      })

      try {
        await this.dataFilterService.renewFilterCache(orgId, [
          FilterTypeEnum.INTEGRATION_ID,
          FilterTypeEnum.INTEGRATION_STATUS,
        ])
        await this.dataFilterService.deleteAllFilterCache(orgId, [
          FilterTypeEnum.CONTAINER_PROVIDER,
          FilterTypeEnum.CONTAINER_CLUSTER_STATE,
          FilterTypeEnum.CONTAINER_NODE_STATE,
          FilterTypeEnum.CONTAINER_NODE_INSTANCE_TYPE,
          FilterTypeEnum.CONTAINER_NODE_PRICING_MODEL,
          FilterTypeEnum.CONTAINER_POD_STATE,
          FilterTypeEnum.CONTAINER_NAMESPACE_STATE,
        ])
      } catch (e) {
        this.logger.warn(
          `Renew filter cache error: ${e?.message}, ${e.stack} in org: ${orgId}`,
        )
      }

      this.auditLogService.log({
        organizationId: orgId,
        userId,
        action: 'CREATE',
        message: 'Create cloud account',
        objectType: 'ACCOUNT',
        objectId: result.id,
        after: result,
        service: 'CLOUD-PROVIDER-DRIVER',
      })

      this.sharedService.clearIntegrationsCache(orgId).catch((e) => {
        this.logger.error(e)
      })
      return result
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async getIntegration(
    orgId: number,
    dto: FindFirstIntegrationArgs,
  ): Promise<IntegrationSafeOutput> {
    const integration: any = await this.findOne(orgId, dto)
    integration.tags = integration.accountTagMapping.map((item) => {
      return {
        id: item.tag.id,
        key: item.tag.key,
        value: item.tag.value,
      }
    })

    const { parentId } = integration
    let children: any = await this.prisma.integration.findMany({
      where: {
        parentId: integration.id,
        isDeleted: false,
        orgId,
      },
      include: {
        accountTagMapping: {
          include: {
            tag: true,
          },
        },
      },
    })
    children = children.map((item) => {
      item.tags =
        item.accountTagMapping.map((item) => {
          return {
            id: item.tag.id,
            key: item.tag.key,
            value: item.tag.value,
          }
        }) || []

      item.manageStatus =
        integration.status === IntegrationStatus.ACTIVE
          ? ManageStatus.MANAGED
          : ManageStatus.UNMANAGED

      return item
    })

    let masterAccount = null
    if (parentId) {
      masterAccount = await this.prisma.integration.findFirst({
        where: {
          id: parentId,
          isDeleted: false,
          orgId,
        },
      })
    }

    return {
      ...integration,
      children,
      masterAccount,
    }
  }

  async findOne(
    orgId: number,
    dto: FindFirstIntegrationArgs,
  ): Promise<Integration> {
    let integration: Integration
    try {
      const { where } = dto

      integration = await this.prisma.integration.findFirst({
        ...dto,
        where: {
          AND: [
            {
              ...where,
            },
            {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
              isDeleted: false,
            },
          ],
        },
        include: {
          _count: {
            select: {
              jobInfo: true,
            },
          },
          jobInfo: {
            where: {
              resourceType: {
                is: {
                  category: {
                    name: {
                      in: LIST_RESOURCE_CATEGORY_DISPLAY,
                    },
                  },
                },
              },
            },
            include: {
              resourceType: true,
              _count: {
                select: {
                  resourceData: true,
                },
              },
            },
            orderBy: {
              resourceTypeId: 'asc',
            },
          },
          accountTagMapping: {
            include: {
              tag: true,
            },
          },
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    if (!integration)
      throw new BadRequestException(
        `Find One: ${ErrorMessage.INTEGRATION_NOT_FOUND} dto: ${JSON.stringify(
          dto,
        )}`,
      )

    return integration
  }

  async findAll(
    orgId: number,
    dto: FindManyIntegrationDto,
  ): Promise<Integration[]> {
    const { where, filter, ...rest } = dto
    const rawDto = JSON.stringify(dto)

    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_LIST_INTEGRATIONS,
      orgId,
      rawDto,
    )

    const cachedValue = await this.redisCacheService
      .get<Integration[] | null>(cacheKey)
      .catch((e) => {
        this.logger.error(e)
        return null
      })

    if (cachedValue) {
      this.transformCachedIntegrations(cachedValue)
      return cachedValue
    }

    try {
      const integrations = await this.prisma.integration.findMany({
        ...rest,
        where: {
          AND: [
            { ...where },
            ...PrismaUtils.buildIntegrationFilterQuery(filter),
            {
              ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
            },
          ],
        },
      })

      for (let i = 0; i < integrations.length; i++) {
        const integration = integrations[i]
        integration['manageStatus'] =
          integration.status === IntegrationStatus.ACTIVE
            ? ManageStatus.MANAGED
            : ManageStatus.UNMANAGED
        integration['tags'] = []
        if (integration['accountTagMapping']?.length) {
          const transformTags = integration['accountTagMapping'].map(
            (tagAccountMapping) => {
              return {
                id: tagAccountMapping.tag.id,
                key: tagAccountMapping.tag.key,
                value: tagAccountMapping.tag.value,
              }
            },
          )
          integration['tags'] = transformTags
        }
      }
      const iChildren = integrations.filter((i) => i.parentId)
      const iParent = integrations.filter((i) => !i.parentId)

      for (let i = 0; i < iParent.length; i++) {
        iParent[i]['children'] = iChildren.filter(
          (item) => item.parentId === iParent[i].id,
        )

        iParent[i]['_count'] = { jobInfo: 0 }
      }

      this.redisCacheService
        .set<Integration[]>(cacheKey, iParent, {
          ttl: DURATION._12_HOUR_S,
        })
        .catch((e) => {
          this.logger.error(e)
        })

      return iParent
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  // FIXME: dto is any
  async update(
    orgId: number,
    userId: number,
    id: number,
    dto: any,
  ): Promise<Integration> {
    const integration = await this.findOne(
      orgId,
      PrismaUtils.buildIntegrationQuery('findOneToUpdate', { orgId, id }),
    )
    const { provider } = integration

    try {
      const updated = await this.prisma.integration.update({
        where: { id },
        data: { ...dto, provider, updatedBy: userId },
      })

      this.auditLogService.log({
        organizationId: orgId,
        userId: userId,
        action: 'UPDATE',
        message: 'Update cloud account',
        objectType: 'ACCOUNT',
        objectId: updated.id,
        before: integration,
        after: updated,
        service: 'CLOUD-PROVIDER-DRIVER',
      })

      this.sharedService.clearIntegrationsCache(orgId).catch((e) => {
        this.logger.error(e)
      })
      return updated
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async remove(
    orgId: number,
    userId: number,
    ids: number[],
    isFullDelete: boolean,
  ): Promise<MultipleIntegration[]> {
    const dataPromises = []
    const relationIntegrationIds = await this.prisma.integration.findMany({
      where: {
        OR: [{ id: { in: ids } }, { parentId: { in: ids } }],
      },
      select: {
        id: true,
        provider: true,
      },
    })

    for (const item of relationIntegrationIds) {
      dataPromises.push(this.handleDelete(orgId, userId, item.id, isFullDelete))
    }

    const results = await Promise.allSettled(dataPromises)
    try {
      await this.dataFilterService.renewFilterCache(orgId, [
        FilterTypeEnum.INTEGRATION_ID,
        FilterTypeEnum.INTEGRATION_STATUS,
      ])
      await this.dataFilterService.deleteAllFilterCache(orgId, [
        FilterTypeEnum.CONTAINER_PROVIDER,
        FilterTypeEnum.CONTAINER_CLUSTER_STATE,
        FilterTypeEnum.CONTAINER_NODE_STATE,
        FilterTypeEnum.CONTAINER_NODE_INSTANCE_TYPE,
        FilterTypeEnum.CONTAINER_NODE_PRICING_MODEL,
        FilterTypeEnum.CONTAINER_POD_STATE,
        FilterTypeEnum.CONTAINER_NAMESPACE_STATE,
      ])
    } catch (e) {
      this.logger.warn(
        `Renew filter cache error: ${e?.message}, ${e.stack} in org: ${orgId}`,
      )
    }
    // Delete discovery job by org. ID & integration ID, with
    relationIntegrationIds.forEach((item) => {
      try {
        return this.jobScheduleService.deleteAllScheduledJobsByIntegration(
          orgId,
          item.id,
          isFullDelete,
        )
      } catch (error) {
        this.logger.error(
          `[Org. ${orgId}] [Integr. ${item.id}]: ${error?.message}`,
        )
      }
    })

    // Clean CUR data:
    if (isFullDelete) {
      for (const item of relationIntegrationIds) {
        try {
          await this.cleanCurData(orgId, item.id, item.provider)
        } catch (e) {
          this.logger.error(`Failed to clean CUR data: ${e}`)
        }
      }
    }

    return results.map((data, index) => {
      return data.status === 'rejected'
        ? {
            ...data.reason.response,
            id: relationIntegrationIds[index],
            success: false,
          }
        : {
            ...data.value,
            success: true,
          }
    })
  }

  async cleanCurData(
    orgId: number,
    integrationId: number,
    provider: CloudProvider,
  ) {
    const cleanTasks = [
      CurUtils.cleanCostAndUsageData(integrationId, provider, this.prisma),
      this.cleanTagData(integrationId),
      this.cleanRegionData(integrationId),
      this.cleanServiceData(integrationId),
    ]

    try {
      await Promise.all(cleanTasks)
    } catch (e) {
      this.logger.error(
        `Failed to clean CUR data for integration ${integrationId}: ${e}`,
      )
    }
  }

  async cleanTagData(integrationId: number) {
    await this.prisma.tag.deleteMany({
      where: {
        pullFromIntegrationId: integrationId,
      },
    })
  }

  async cleanRegionData(integrationId: number) {
    await this.prisma.filterRegion.deleteMany({
      where: {
        pullFromIntegrationId: integrationId,
      },
    })
  }

  async cleanServiceData(integrationId: number) {
    await this.prisma.filterService.deleteMany({
      where: {
        pullFromIntegrationId: integrationId,
      },
    })
  }

  async updateIntegrationCredentials(
    orgId: number,
    userId: number,
    id: number,
    dto: UpdateIntegrationInputDto,
  ): Promise<Integration> {
    const newDto = await this.transformUpdateIntegrationCredentialsData(
      orgId,
      id,
      dto,
    )

    if (ArrayUtils.isEmpty(Object.keys(newDto)))
      throw new BadRequestException('At least 1 field must be updated!')

    let isConnected = undefined
    let status = undefined
    let message = ''
    try {
      isConnected = await this.checkConnection(orgId, id, dto)
      message = !isConnected ? ErrorMessage.INVALID_CREDENTIALS : ''
      if (status !== IntegrationStatus.PENDING) {
        // Skip updating status if it's PENDING because BE still checking
        status = isConnected
          ? IntegrationStatus.ACTIVE
          : IntegrationStatus.ERROR
      }
    } catch (e) {
      this.logger.error(
        `Failed to test connection! OrgId ${orgId} - integrationId ${id} ${e}`,
      )
    }

    return await this.update(orgId, userId, id, {
      ...newDto,
      isConnected: { set: isConnected },
      status: { set: status },
      message: { set: message },
    })
  }

  private async transformUpdateIntegrationCredentialsData(
    orgId: number,
    id: number,
    dto: UpdateIntegrationInputDto,
  ): Promise<IntegrationUpdateInput> {
    const { name, variant, credentials } = dto

    let newDto: IntegrationUpdateInput = {}

    if (name) newDto = { name: { set: name } }

    const { provider, integrationMethod, cloudIdentity } = await this.findOne(
      orgId,
      {
        where: { id: { equals: id } },
      },
    )

    if (integrationMethod === IntegrationMethod.ADMIN_IDENTITY) {
      switch (provider) {
        case CloudProvider.GCP:
          {
            let newVariant = {}

            if ((variant as GcpConfigsInterface)?.billingAccountId)
              newVariant = {
                billingAccountId: (variant as GcpConfigsInterface)
                  .billingAccountId,
              }

            if ((variant as GcpConfigsInterface)?.datasetName) {
              newVariant = {
                ...newVariant,
                datasetName: (variant as GcpConfigsInterface).datasetName,
              }
            }

            newDto = {
              ...newDto,
              variant:
                (!ArrayUtils.isEmpty(Object.keys(newVariant)) && {
                  ...newVariant,
                  projectId: cloudIdentity,
                }) ||
                undefined,
            }
          }
          break
      }
    } else {
      switch (provider) {
        case CloudProvider.AWS: {
          newDto = { ...newDto, credentials: credentials || undefined }
          break
        }

        case CloudProvider.AZURE: {
          newDto = { ...newDto, credentials: credentials || undefined }
          break
        }

        case CloudProvider.DO: {
          newDto = { ...newDto, credentials: credentials || undefined }
          break
        }

        case CloudProvider.GCP: {
          let newVariant = {}
          if ((variant as GcpConfigsInterface)?.billingAccountId)
            newVariant = {
              billingAccountId: (variant as GcpConfigsInterface)
                .billingAccountId,
            }

          if ((variant as GcpConfigsInterface)?.datasetName) {
            newVariant = {
              ...newVariant,
              datasetName: (variant as GcpConfigsInterface).datasetName,
            }
          }

          const credentialsObj = credentials as GcpCredentialsDto
          if (credentialsObj && credentialsObj.private_key !== undefined) {
            if (!CryptoUtils.isPrivateKey(credentialsObj.private_key)) {
              const decoded = Buffer.from(
                credentialsObj.private_key,
                'base64',
              ).toString()
              credentialsObj.private_key = decoded.split('\\n').join('\n')
              if (!CryptoUtils.isPrivateKey(credentialsObj.private_key))
                throw new BadRequestException(ErrorMessage.INVALID_PRIVATE_KEY)
            }
          } else if (credentialsObj && !credentialsObj.private_key) {
            throw new BadRequestException(ErrorMessage.INVALID_PRIVATE_KEY)
          }

          newDto = {
            ...newDto,
            credentials: credentialsObj || undefined,
            variant:
              (!ArrayUtils.isEmpty(Object.keys(newVariant)) && {
                ...newVariant,
                projectId: cloudIdentity,
              }) ||
              undefined,
          }
          break
        }
      }
    }

    return newDto
  }

  async checkConnection(
    orgId: number,
    id: number,
    dto: UpdateIntegrationInputDto,
  ): Promise<boolean> {
    const integration = await this.findOne(orgId, {
      where: { id: { equals: id } },
    })

    const { variant, credentials } =
      await this.transformUpdateIntegrationCredentialsData(orgId, id, dto)
    return await this.cloudAuthService.testConnection({
      ...integration,
      variant: variant || integration.variant,
      credentials: await this.securityService.encrypt(
        credentials || integration.credentials, // encrypted
      ),
    })
  }

  async reActivate(
    orgId: number,
    userId: number,
    ids: number[],
  ): Promise<MultipleIntegration[]> {
    const dataPromises = []
    const integrations = await this.prisma.integration.findMany({
      where: {
        OR: [{ id: { in: ids } }, { parentId: { in: ids } }],
      },
    })
    for (const item of integrations) {
      dataPromises.push(
        // Update integration status
        this.update(orgId, userId, item.id, {
          status: {
            set: item.isConnected
              ? IntegrationStatus.ACTIVE
              : IntegrationStatus.UNCONFIRMED,
          },
        }),
      )
      // Check integration access
      this.updateAccessThenCreateJobs(orgId, userId, item.id)
        .then(() => {
          // Re-auto discovery
          this.syncDataByIntegrationId(orgId, userId, item.id).catch((e) => {
            // TODO: Should have a mechanism to log & handle exception here
            throw e
          })
        })
        .catch((e) => {
          // TODO: Should have a mechanism to log & handle exception here
          throw e
        })
    }

    const results = await Promise.allSettled(dataPromises)

    return results.map((data, index) => {
      return data.status === 'rejected'
        ? {
            ...data.reason.response,
            id: integrations[index].id,
            success: false,
          }
        : {
            ...data.value,
            success: true,
          }
    })
  }

  /**
   *
   * @param orgId The organization ID
   * @param userId The user ID
   * @param id The integration ID
   * @returns Integration
   */
  async updateAccessThenCreateJobs(
    orgId: number,
    userId: number,
    id: number,
  ): Promise<Integration> {
    const integration = await this.cloudAuthService.checkAccess(
      orgId,
      userId,
      id,
    )

    await this.dataRecovery(integration)
    return integration
  }

  private async handleDelete(
    orgId: number,
    userId: number,
    id: number,
    isFullDelete: boolean,
  ): Promise<Integration> {
    try {
      const iBefore = await this.findOne(
        orgId,
        PrismaUtils.buildIntegrationQuery('findOneToDelete', { orgId, id }),
      )
      const jobInfoIds = (
        await this.prisma.jobInfo.findMany({
          where: { integrationId: id },
          select: { id: true },
        })
      ).map((i) => i.id)

      // To remove all / update status resource data based on `isFullDelete`
      const updateManyData = isFullDelete
        ? { isDeleted: { set: true } }
        : { resourceState: { set: ResourceDataState.OUT_OF_SYNC } }
      const promiseAlls = []
      promiseAlls.push(
        this.prisma.resourceData.updateMany({
          where: { jobInfoId: { in: jobInfoIds } },
          data: updateManyData,
        }),
      )

      // Mark `isDeleted` = true for cloud_provider_driver containers
      const containers = await this.prisma.container.findMany({
        where: {
          resourceData: {
            isDeleted: false,
            jobInfo: {
              integration: {
                id,
                orgId,
                isDeleted: false,
              },
            },
          },
        },
      })

      if (containers.length) {
        const toRemoveContainerIds: number[] = []
        const toRemoveContainerRdIds: number[] = []
        containers.forEach((c) => {
          toRemoveContainerIds.push(c.id)
          toRemoveContainerRdIds.push(c.resourceDataId)
        })
        promiseAlls.push(
          this.prisma.container.updateMany({
            where: {
              isDeleted: false,
              id: {
                in: toRemoveContainerIds,
              },
            },
            data: {
              isDeleted: true,
            },
          }),
        )

        // Mark `isDeleted` = true for cloud_provider_driver container_nodes
        promiseAlls.push(
          this.prisma.containerNode.updateMany({
            where: {
              isDeleted: false,
              containerId: {
                in: toRemoveContainerIds,
              },
            },
            data: {
              isDeleted: true,
            },
          }),
        )
        // Mark `isDeleted` = true for cloud_provider_driver container_namespaces
        promiseAlls.push(
          this.prisma.containerNamespace.updateMany({
            where: {
              isDeleted: false,
              containerId: {
                in: toRemoveContainerIds,
              },
            },
            data: {
              isDeleted: true,
            },
          }),
        )
        // Mark `isDeleted` = true for cloud_provider_driver container_pods
        promiseAlls.push(
          this.prisma.containerPod.updateMany({
            where: {
              isDeleted: false,
              containerId: {
                in: toRemoveContainerIds,
              },
            },
            data: {
              isDeleted: true,
            },
          }),
        )

        const k8sExternalClusters = await this.k8sPrisma.k8sCluster.findMany({
          where: {
            isDeleted: false,
            cloudverseId: {
              in: toRemoveContainerRdIds,
            },
          },
        })

        if (k8sExternalClusters.length) {
          const k8sClusterIds = k8sExternalClusters.map((kc) => kc.id)
          // Mark `isDeleted` = true for k8s_external_endpoint K8sPodCost
          promiseAlls.push(
            this.k8sPrisma.k8sPodCost.updateMany({
              where: {
                K8sPod: {
                  clusterId: {
                    in: k8sClusterIds,
                  },
                },
              },
              data: {
                isDeleted: true,
              },
            }),
          )
          // Mark `isDeleted` = true for k8s_external_endpoint K8sPodUtilization
          promiseAlls.push(
            this.k8sPrisma.k8sPodUtilization.updateMany({
              where: {
                pod: {
                  clusterId: {
                    in: k8sClusterIds,
                  },
                },
              },
              data: {
                isDeleted: true,
              },
            }),
          )
          // Mark `isDeleted` = true for k8s_external_endpoint K8sPod
          promiseAlls.push(
            this.k8sPrisma.k8sPod.updateMany({
              where: {
                clusterId: {
                  in: k8sClusterIds,
                },
              },
              data: {
                isDeleted: true,
              },
            }),
          )
          // Mark `isDeleted` = true for k8s_external_endpoint K8sNamespaceCost
          promiseAlls.push(
            this.k8sPrisma.k8sNamespaceCost.updateMany({
              where: {
                isDeleted: false,
                K8sNamespace: {
                  isDeleted: false,
                  clusterId: {
                    in: k8sClusterIds,
                  },
                },
              },
              data: {
                isDeleted: true,
              },
            }),
          )
          // Mark `isDeleted` = true for k8s_external_endpoint K8sNamespace
          promiseAlls.push(
            this.k8sPrisma.k8sNamespace.updateMany({
              where: {
                isDeleted: false,
                clusterId: {
                  in: k8sClusterIds,
                },
              },
              data: {
                isDeleted: true,
              },
            }),
          )
          // Mark `isDeleted` = true for k8s_external_endpoint K8sNode
          promiseAlls.push(
            this.k8sPrisma.k8sNode.updateMany({
              where: {
                isDeleted: false,
                clusterId: {
                  in: k8sClusterIds,
                },
              },
              data: {
                isDeleted: true,
              },
            }),
          )
          // Mark `isDeleted` = true for k8s_external_endpoint K8sCluster
          promiseAlls.push(
            this.k8sPrisma.k8sCluster.updateMany({
              where: {
                id: {
                  in: k8sClusterIds,
                },
              },
              data: {
                isDeleted: true,
              },
            }),
          )
        }
      }

      // To remove all recomemndations
      promiseAlls.push(
        this.prisma.recommendation.updateMany({
          where: { jobInfoId: { in: jobInfoIds } },
          data: { isDeleted: { set: true } },
        }),
      )

      // To remove all jobInfos
      promiseAlls.push(
        this.prisma.jobInfo.updateMany({
          where: { id: { in: jobInfoIds } },
          data: { isDeleted: { set: true } },
        }),
      )

      if (isFullDelete) {
        // To remove all TagAccountMapping
        promiseAlls.push(
          this.prisma.accountTagMapping.deleteMany({
            where: { integrationId: id },
          }),
        )
      }

      Promise.allSettled(promiseAlls)
        .then(() => {
          this.logger.log(`Deleted all data for integration ${id}`)
        })
        .catch(this.logger.error)

      // Remove
      const iAfter = await this.prisma.integration.update({
        where: { id },
        data: {
          isDeleted: isFullDelete,
          status: isFullDelete ? undefined : IntegrationStatus.INACTIVE,
          updatedBy: userId,
        },
      })

      this.auditLogService.log({
        organizationId: orgId,
        userId,
        action: isFullDelete ? 'DELETE' : 'DEACTIVATE',
        objectType: 'ACCOUNT',
        objectId: iBefore.id,
        before: iBefore,
        after: isFullDelete || iAfter,
        service: 'CLOUD-PROVIDER-DRIVER',
      })

      // Run after delete integration in db
      if (isFullDelete) {
        // Aggregate credit discount
        this.cloudCostService.aggregateCreditDiscount(orgId).catch((error) => {
          this.logger.error(
            `Error when aggregate credit discount after delete integration: ${error}`,
          )
        })
      }

      this.sharedService.clearIntegrationsCache(orgId).catch((e) => {
        this.logger.error(e)
      })
      return iAfter
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  private async getUserIdentityParams(
    dto: CreateIntegrationInput,
  ): Promise<CreateIntegrationInput> {
    const { provider, credentials, orgId, variant } = dto
    let { cloudIdentity } = dto
    /**
     * Start - Get cloud identity, variant,
     */
    try {
      switch (provider) {
        case CloudProvider.AWS: {
          // Get cloudIdentity by secret key
          cloudIdentity = await this.cloudAuthService.getIdentity(
            provider,
            credentials,
          )
          break
        }

        case CloudProvider.GCP: {
          const { projectId } = variant as GcpConfigsInterface
          cloudIdentity = projectId
          break
        }

        case CloudProvider.DO: {
          // Get cloudIdentity by access token
          cloudIdentity = await this.cloudAuthService.getIdentity(
            provider,
            credentials,
          )
          break
        }

        case CloudProvider.AZURE: {
          const { subscriptionId } = credentials as AzureCredentialsInterface
          cloudIdentity = subscriptionId
          break
        }

        case CloudProvider.TCC: {
          cloudIdentity = await this.cloudAuthService.getIdentity(
            provider,
            credentials,
          )
          break
        }

        case CloudProvider.ALC: {
          // Get cloudIdentity by secret key
          cloudIdentity = await this.cloudAuthService.getIdentity(
            provider,
            credentials,
          )
          break
        }

        case CloudProvider.HUAWEI: {
          cloudIdentity = await this.cloudAuthService.getIdentity(
            provider,
            credentials,
          )
          break
        }

        case CloudProvider.DATABRICKS: {
          const { accountId, callbackToken, workspaceId } =
            credentials as DatabricksCredentialsInterface
          if (workspaceId) {
            cloudIdentity = workspaceId
            dto.status = IntegrationStatus.ACTIVE
          } else {
            cloudIdentity = accountId
            const { uuid, prefix } = TokenUtil.decodeTokenJwt(
              callbackToken,
              process.env.JWT_SECRET,
            ) as DatabricksCredentialsInterface
            credentials.uuid = uuid
            credentials.prefix = prefix
            dto.status = IntegrationStatus.PENDING
          }
          break
        }
        case CloudProvider.ORACLE: {
          const { tenancyId } = credentials as OracleCredentialsInterface
          cloudIdentity = tenancyId
          break
        }
        case CloudProvider.DATADOG: {
          cloudIdentity = await this.cloudAuthService.getIdentity(
            provider,
            credentials,
          )
          break
        }
        default:
          break
      }
      /**
       * End - Get cloud identity, variant
       */

      return { ...dto, credentials, cloudIdentity }
    } catch (error) {
      this.logger.error(
        `OrgId - ${orgId} provider ${provider} ${ErrorMessage.INVALID_CREDENTIALS}: ${error}`,
      )
      throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
    }
  }

  private getAdminIdentityParams(
    dto: CreateIntegrationInput,
  ): CreateIntegrationInput {
    const { provider, credentials, variant } = dto
    let { cloudIdentity } = dto

    /**
     * Start - Get cloud identity, variant,
     */
    switch (provider) {
      case CloudProvider.GCP: {
        const { projectId } = variant as GcpConfigsInterface
        cloudIdentity = projectId
        break
      }
      case CloudProvider.AZURE: {
        const { subscriptionId } = credentials as AzureCredentialsInterface
        cloudIdentity = subscriptionId
        break
      }

      case CloudProvider.AWS:
      case CloudProvider.DO:
      case CloudProvider.TCC: {
        break
      }

      default:
        break
    }
    /**
     * End - Get cloud identity, variant
     */

    return { ...dto, credentials, cloudIdentity, variant }
  }

  private async dataRecovery(integration: Integration): Promise<void> {
    const { id, isConnected } = integration
    if (isConnected) {
      const updateJobInfo = this.prisma.jobInfo.updateMany({
        where: { integrationId: id },
        data: {
          isDeleted: { set: false },
        },
      })
      const createJobInfo =
        this.jobInfoService.createJobWithAllResourceTypes(id)

      await Promise.all([updateJobInfo, createJobInfo])
    }
  }

  discoveryCreditByIntegrationId(integration: Integration, range?: DateRange) {
    if (!integration.parentId) {
      this.cloudCostService
        .syncCreditDiscount(integration, range)
        .then(async () => {
          return await this.cloudCostService.aggregateCreditDiscount(
            integration.orgId,
          )
        })
        .catch((err) => this.logger.error(err))
    }
  }

  async syncDataByIntegrationId(
    orgId: number,
    userId: number,
    id: number,
  ): Promise<JobOutput> {
    await this.findOne(orgId, {
      where: { id: { equals: id } },
    })

    const integration = await this.cloudAuthService.checkAccess(
      orgId,
      userId,
      id,
    )

    // check account
    const checkMasterAccount = await this.cloudAuthService.checkMasterAccount(
      integration,
    )
    if (checkMasterAccount) {
      await this.cloudAuthService
        .createChildrenAccount(integration)
        .catch((error) => {
          this.logger.log(
            `Create children accounts error -->> ${error?.message}`,
          )
        })
      // Update integration to isMasterAccount = true
      if (integration.integrationType !== IntegrationType.MASTER) {
        await this.prisma.integration.update({
          where: { id },
          data: { integrationType: IntegrationType.MASTER },
        })

        this.sharedService.clearIntegrationsCache(orgId).catch((e) => {
          this.logger.error(e)
        })
      }
    } else {
      await this.syncAccountTags(integration)
    }

    this.discoveryCreditByIntegrationId(integration)
    this.syncCostBilling(integration).catch((e) => this.logger.error(e))

    // sync
    const arrPromises = await this.cloudResourcesService.syncResources(
      integration,
    )

    if (integration.provider === CloudProvider.AWS) {
      await this.cloudResourcesService.cacheAllAWSTags(orgId, integration)
    }
    await this.triggerNewDiscoveryFlow(orgId, integration.id).catch((e) =>
      this.logger.error(
        `Error when trigger new flow discovery; ${JSON.stringify(e)}`,
      ),
    )
    Promise.all(arrPromises)
      .then(() => {
        // Remove cache asset maping region
        const cacheKeyAssetRegion = RedisCacheUtils.buildKey(
          CACHE_KEY_ASSET_MAPPING_REGION,
          orgId,
        )
        this.redisCacheService
          .del(cacheKeyAssetRegion)
          .catch((e) =>
            this.logger.error(
              `Delete cache ${cacheKeyAssetRegion} error: ${e?.message}, ${e.stack}`,
            ),
          )
        // Reset cache data after add integration
        this.dataFilterService.renewFilterCache(orgId).catch((e) => {
          this.logger.error(
            `Renew filter cache error: ${e?.message}, ${e.stack}`,
          )
        })

        this.cloudCostService
          .syncAll(integration)
          .catch((err) => this.logger.error(err))

        // Start calculating statistic after add provider
        this.statisticService
          .syncByOrgId(
            moment.utc(moment().startOf('day')),
            moment.utc(moment().endOf('day')),
            orgId,
          )
          .catch((e) => {
            this.logger.warn(orgId, e)
          })
        // TODO: Container Sync Data
        this.k8sClusterService.syncData(integration).catch((e) => {
          this.logger.warn(orgId, e)
        })

        // Update asset of rule product
        this.productMappingService
          .updateRuleProductMapping(orgId)
          .catch((e) => {
            this.logger.warn(
              `Failed to update rule product mapping: org: ${orgId}, err: ${e}`,
            )
          })
      })
      .catch((e) => this.logger.error(e))

    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  async syncCostBilling(integration: Integration, range?: DateRange) {
    await this.cloudCostService
      .syncAll(
        integration,
        range ? { start: range.from, end: range.to } : null,
        ResourceTypeEnum.COST_BILLING,
      )
      .catch((e) => this.logger.error(e))
  }

  pulishProductCostUpdateEventToBudgeting(payload: any) {
    const eventData: IEventPublish = {
      exchange: process.env.RABBITMQ_BUDGET_EXCHANGE,
      queue: 'product.cost.update',
      message: payload,
    }
    this.queueService.publishEvent(eventData)
  }

  async syncAccountTags(integration: Integration) {
    try {
      await this.cloudAuthService.addAccountTags(integration)
    } catch (error) {
      this.logger.warn(
        `Sync AWS tag integration[${integration.id}] error -->> ${error}`,
      )
    }
  }

  async triggerAutoDiscovery(
    orgId: number,
    userId: number,
    id: number,
    orgName?: string,
  ) {
    const intervalTime = 15 //seconds
    const timeoutTime = 5 // minutes
    let cnt = 0
    let isSystemJobOneSuccess = false
    let isSystemJobTwoSuccess = false
    let isRecommendationJobSuccess = false
    let isStatisticJobSuccess = false
    let isResourceMetricJobSuccess = false
    let isThresholdObservationJobSuccess = false
    let isCustomRecommendationGenerationJobSuccess = false
    let isTriggerJobOneSuccess = false
    let discoverySchedule: CronicleJobModel = null
    let cntConnect = 0

    const interval = setInterval(async () => {
      cnt++
      this.logger.debug(
        `OrgId: ${orgId} - Integration: ${id} - SetInterval run - ${cnt} -->> ${new Date()}`,
      )
      try {
        const { isConnected, message, provider, name } =
          await this.updateAccessThenCreateJobs(orgId, userId, id)
        const triggerMinute = Math.floor(CryptoUtils.randomNumber(0, 60))

        if (isConnected) {
          cntConnect++
          this.logger.debug(`CHECK ISCONNECT -->> ${cntConnect}`)
          clearInterval(interval)
          // Create schedule job and trigger job discovery
          if (!isSystemJobOneSuccess) {
            try {
              isSystemJobOneSuccess = true
              discoverySchedule =
                await this.jobScheduleService.createExternalScheduleJob(
                  orgId,
                  'SYSTEM',
                  {
                    integrationId: id,
                    name: '[Auto discovery] System',
                    description:
                      'This is automatically created for new integration.',
                    jobType: ScheduleJobType.DISCOVERY,
                    timezone: 'Asia/Ho_Chi_Minh', //TODO: change by user time zone
                    timing: {
                      frequency: 'daily',
                      hours: [7],
                      minutes: [triggerMinute],
                    },
                  },
                  orgName,
                )
            } catch (e) {
              this.logger.error(
                `Failed to create job for integration ${id}, [Auto discovery] System, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }

          if (!isSystemJobTwoSuccess) {
            try {
              isSystemJobTwoSuccess = true
              await this.jobScheduleService.createExternalScheduleJob(
                orgId,
                'SYSTEM',
                {
                  integrationId: id,
                  name: '[Pull cost] System',
                  description:
                    'This is automatically created for new integration.',
                  jobType: ScheduleJobType.PULL_COST,
                  timezone: 'Asia/Ho_Chi_Minh', //TODO: change by user time zone
                  timing: {
                    frequency: 'weekly',
                    hours: [8],
                    minutes: [triggerMinute],
                    weekdays: [0],
                  },
                },
                orgName,
              )
            } catch (e) {
              this.logger.error(
                `Failed to create job for integration ${id}, [Pull cost] System, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }

          if (!isRecommendationJobSuccess) {
            try {
              isRecommendationJobSuccess = true
              await this.jobScheduleService.createExternalScheduleJob(
                orgId,
                'SYSTEM',
                {
                  integrationId: id,
                  name: '[Recommendation] System',
                  description:
                    'This is automatically created for new integration.',
                  jobType: ScheduleJobType.RECOMMENDATION,
                  timezone: 'Asia/Ho_Chi_Minh', //TODO: change by user time zone
                  timing: {
                    frequency: 'daily',
                    hours: [6],
                    minutes: [triggerMinute],
                  },
                },
                orgName,
              )
            } catch (e) {
              this.logger.error(
                `Failed to create job for integration ${id}, [Recommendation] System, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }

          if (!isResourceMetricJobSuccess) {
            try {
              isResourceMetricJobSuccess = true
              await this.jobScheduleService.createExternalScheduleJob(
                orgId,
                'SYSTEM',
                {
                  integrationId: id,
                  name: '[ResourceMetrics] System',
                  description:
                    'This is automatically created for new integration.',
                  jobType: ScheduleJobType.RESOURCE_METRICS,
                  timezone: 'UTC',
                  timing: {
                    hours: [3, 9, 15, 21],
                    minutes: [25],
                  },
                },
                orgName,
              )
            } catch (e) {
              this.logger.error(
                `Failed to create job for integration ${id}, [ResourceMetrics] System, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }

          if (!isThresholdObservationJobSuccess) {
            try {
              isThresholdObservationJobSuccess = true
              await this.jobScheduleService.createExternalScheduleJob(
                orgId,
                'SYSTEM',
                {
                  integrationId: id,
                  name: '[Threshold Observation] System',
                  description:
                    'This is automatically created for new integration.',
                  jobType: ScheduleJobType.THRESHOLD_OBSERVATION,
                  timezone: 'Asia/Ho_Chi_Minh',
                  timing: {
                    frequency: 'daily',
                    hours: [3],
                    minutes: [45],
                  },
                },
                orgName,
              )
            } catch (e) {
              this.logger.error(
                `Failed to create job for integration ${id}, [Threshold Observation] System, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }

          if (!isCustomRecommendationGenerationJobSuccess) {
            try {
              isCustomRecommendationGenerationJobSuccess = true
              await this.jobScheduleService.createExternalScheduleJob(
                orgId,
                'SYSTEM',
                {
                  integrationId: id,
                  name: '[Custom recommendation] System',
                  description:
                    'This is automatically created for new integration.',
                  jobType: ScheduleJobType.CUSTOM_RECOMMENDATION_GENERATION,
                  timezone: 'Asia/Ho_Chi_Minh',
                  timing: {
                    frequency: 'daily',
                    hours: [4],
                    minutes: [45],
                  },
                },
                orgName,
              )
            } catch (e) {
              this.logger.error(
                `Failed to create job for integration ${id}, [Custom recommendation] System, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }

          if (!isStatisticJobSuccess) {
            try {
              isStatisticJobSuccess = true
              await this.jobScheduleService.createReportJob(
                orgId,
                'SYSTEM',
                {
                  objectId: orgId,
                  name: '[Statistics] System',
                  description:
                    'This is automatically created for new integration.',
                  jobType: ScheduleJobType.STATISTICS,
                  timezone: 'Asia/Ho_Chi_Minh', //TODO: change by user time zone
                  timing: {
                    frequency: 'daily',
                    hours: [STATISTIC_JOB_HOUR_START],
                    minutes: [STATISTIC_JOB_MINUTE_START],
                  },
                },
                orgName,
              )
            } catch (e) {
              this.logger.error(
                `Failed to create job for integration ${id}, [Statistics] System, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }

          if (!isTriggerJobOneSuccess && isSystemJobOneSuccess) {
            try {
              isTriggerJobOneSuccess = true
              await this.jobScheduleService.triggerScheduleJob(
                orgId,
                'SYSTEM',
                {
                  id: discoverySchedule.id,
                },
              )
            } catch (e) {
              this.logger.error(
                `Failed trigger discovery for integration ${id}, err: ${JSON.stringify(
                  e,
                )}`,
              )
            }
          }
          this.logger.log(
            `Add Cloud Account Success! orgId: ${orgId} - provider: ${provider} - account Name: ${name}`,
          )
        } else {
          if (message) clearInterval(interval)
        }
      } catch (e) {
        this.logger.warn(
          `Trigger job failed!, integration ${id}, err: ${JSON.stringify(e)}`,
        )
      }
    }, intervalTime * 1000)

    const timeout = setTimeout(async () => {
      this.logger.log(
        `OrgId: ${orgId} - Integration: ${id} - SetTimeOut run -->> ${new Date()}`,
      )

      clearInterval(interval)

      let unConfirmedIntegration: Integration
      try {
        unConfirmedIntegration = await this.findOne(orgId, {
          where: {
            id: { equals: id },
            status: { equals: IntegrationStatus.INITIALIZING },
            isDeleted: { equals: false },
          },
        })
      } catch (error) {
        this.logger.warn(error)
      }

      if (unConfirmedIntegration) {
        const isErrorProvider = [
          CloudProvider.GCP,
          CloudProvider.ORACLE,
        ].includes(unConfirmedIntegration.provider)

        if (isErrorProvider) {
          await this.update(orgId, userId, id, {
            status: { set: IntegrationStatus.ERROR },
            message: ErrorMessage.GCP_INTEGRATION_NOT_CONNECTED,
          })
        } else {
          await this.update(orgId, userId, id, {
            status: { set: IntegrationStatus.UNCONFIRMED },
          })
        }
      }

      clearTimeout(timeout)
    }, timeoutTime * 1000 * 60)
  }

  async syncPerspectiveAndCommonService(
    orgId: number,
    schedulerJobId: string,
    range?: DateRange,
  ) {
    let syncResponse: DiscoveryResponseInterface = {
      status: ScheduleJobStatusEnum.COMPLETED,
      schedulerJobId,
      eventType: ScheduleEventTypeEnum.TRIGGER_JOB_PERSPECTIVE,
    }

    // Discovery credit discount
    this.triggerSyncCreditDiscount(orgId).catch((error) => {
      this.logger.log(`_triggerSyncCreditDiscount ${orgId}`)
      this.logger.error(error)
    })

    await this.snapshotCommonServiceService
      .syncCommonServiceDailyCost(Number(orgId), false, [], range)
      .catch((error) => {
        this.logger.error(error)

        syncResponse = {
          status: ScheduleJobStatusEnum.FAILED,
          schedulerJobId,
          error: error?.message,
          eventType: ScheduleEventTypeEnum.TRIGGER_JOB_PERSPECTIVE,
        }
      })

    this.logger.log(`Common service job done: ${orgId}`)

    const productQuery = `
        select p.id from platform_iam."Product" p
        where p."organizationId" = ${orgId}
        and p."isDeleted" = false
      `
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<{ id: number }[]>(productQuery)
    const productIds = result.map((p) => p.id)
    await this.snapshotProductService
      .syncProductDailyCost(Number(orgId), false, productIds, range, true)
      .catch((error) => {
        this.logger.error(error)

        syncResponse = {
          status: ScheduleJobStatusEnum.FAILED,
          schedulerJobId,
          error: error?.message,
          eventType: ScheduleEventTypeEnum.TRIGGER_JOB_PERSPECTIVE,
        }
      })

    this.logger.log(`Product/Customer job done: ${orgId}`)
    // REFRESH AND AUTO ALLOCATION FOR DRL
    if (process.env.DRL_ORG_ID && orgId === Number(process.env.DRL_ORG_ID)) {
      // currently only DRL use this feature
      // TODO: will discuss with Product team to enable this feature for other orgs
      await this.commonCostAllocatonSevice.autoCreateCommonCostAllocationForDRL(
        range,
      )
      await this.snapshotProductService.refreshViewSpendTrend()
    }
    // trigger budgeting update currentCost
    const eventPayload = {
      correlationId: Date.now(),
      organizationId: orgId,
      userId: 0,
      data: {},
    }
    this.pulishProductCostUpdateEventToBudgeting(eventPayload)

    // CHECK IF SUCCESS
    const message: CostResponseMessageInterface = {
      runAt: new Date(),
      eventType: ScheduleEventTypeEnum.TRIGGER_ALARM_PULL_COST,
      data: {},
      orgId: orgId,
    }

    await this.queueService.publish(
      process.env.RABBITMQ_ALARM_TRIGGER_EXCHANGE,
      process.env.RABBITMQ_ALARM_ROUTING_KEY,
      message,
    )
  }

  async triggerSyncCreditDiscount(orgId: number, range?: DateRange) {
    const integrations = await this.prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
        parentId: null,
        status: 'ACTIVE',
      },
    })

    for (const integration of integrations) {
      try {
        if (!integration.parentId) {
          await this.cloudCostService.syncCreditDiscount(integration, range)
        }
      } catch (error) {
        this.logger.warn(error)
      }
    }

    await this.cloudCostService.aggregateCreditDiscount(orgId)
  }

  /**
   *
   * @param msgPayload
   */
  @RabbitSubscribe({
    exchange: process.env.RABBITMQ_JOB_TRIGGER_EXCHANGE,
    queue: process.env.RABBITMQ_JOB_TRIGGER_QUEUE,
    routingKey: process.env.RABBITMQ_ROUTING_KEY,
    queueOptions: {
      durable: true,
    },
  })
  async triggerExternalJob(msgPayload: DiscoveryJobDto) {
    const {
      integrationId,
      schedulerJobId,
      pattern,
      jobType,
      policyId,
      orgId,
      objectId,
      runAt,
      callbackUrl,
      start,
      end,
    } = msgPayload

    if (pattern !== QueueJobPatternEnum.JOB_TRIGGER) return

    this.logger.log(`Trigger job ${jobType}. Integration ID: ${integrationId}`)

    const headers = {
      'Content-Type': 'application/json',
    }

    const range: DateRange | undefined = start
      ? {
          from: moment(start).startOf('day').toDate(),
          to: moment(end).endOf('day').toDate(),
        }
      : undefined

    const sendCallback = async (
      eventType: ScheduleEventTypeEnum,
      extraLog?: string,
    ) => {
      this.logger.log(
        extraLog || `Job done: ${integrationId || orgId || objectId}`,
      )
      const syncResponse: DiscoveryResponseInterface = {
        status: ScheduleJobStatusEnum.COMPLETED,
        schedulerJobId,
        eventType,
      }
      await HttpUtils.putJson(callbackUrl, syncResponse, headers)
    }

    try {
      switch (jobType) {
        case ScheduleJobType.DISCOVERY:
          await this.discoverByIntegrationId(
            Number(integrationId),
            schedulerJobId,
          )
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_SERVICE_DISCOVERY,
          )
          break

        case ScheduleJobType.PULL_COST:
          await this.syncCostByIntegrationId(
            Number(integrationId),
            schedulerJobId,
          )
          await sendCallback(ScheduleEventTypeEnum.TRIGGER_JOB_PULL_COST)
          break

        case ScheduleJobType.RECOMMENDATION:
          await this.syncRecommendationByIntegrationId(
            Number(integrationId),
            schedulerJobId,
          )
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_PULL_RECOMMENDATION,
          )
          break

        case ScheduleJobType.RESOURCE_METRICS:
          await this.syncResourceMetricsByIntegrationId(
            Number(integrationId),
            schedulerJobId,
            range
              ? {
                  startDate: range.from,
                  endDate: range.to,
                  granularity: RecommendationChartGranularityEnum.DAILY,
                }
              : null,
          )
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_PULL_RESOURCE_METRICS,
          )
          break

        case ScheduleJobType.POLICY:
          await this.tagPolicyByOrg(policyId, orgId, schedulerJobId)
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_SERVICE_CATEGORIZE,
            `Job done policyId: ${policyId}, orgId: ${orgId}`,
          )
          break

        case ScheduleJobType.STATISTICS:
          await this.syncStatisticsByOrgId(
            Number(objectId),
            schedulerJobId,
            runAt,
          )
          await sendCallback(ScheduleEventTypeEnum.TRIGGER_JOB_SYNC_STATISTICS)
          break

        case ScheduleJobType.THRESHOLD_OBSERVATION:
          await this.syncThresholdObservationByIntegrationId(
            Number(integrationId),
            schedulerJobId,
          )
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_SYNC_THRESHOLD_OBSERVATION,
          )
          break

        case ScheduleJobType.CUSTOM_RECOMMENDATION_GENERATION:
          await this.syncCustomRecommendationGenerationByIntegrationId(
            Number(integrationId),
            schedulerJobId,
          )
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_SYNC_CUSTOM_RECOMMENDATION_GENERATION,
          )
          break

        case ScheduleJobType.PERSPECTIVE:
          this.logger.log(`[PERSPECTIVE] Job start for orgId: ${orgId}`)
          await this.syncPerspectiveAndCommonService(orgId, schedulerJobId)
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_PERSPECTIVE,
            `[PERSPECTIVE] Job done for orgId: ${orgId}`,
          )
          break

        case ScheduleJobType.SUB_ORGANIZATION:
          await this.subOrganizationService.sync(schedulerJobId)
          await sendCallback(
            ScheduleEventTypeEnum.TRIGGER_JOB_SUB_ORG,
            `[SUB_ORGANIZATION] Job done for orgId: ${orgId}`,
          )
          break

        default:
          this.logger.warn(`Unhandled job type: ${jobType}`)
          break
      }
    } catch (e) {
      this.logger.error(`Error executing jobType ${jobType}:`, e)
    }
  }

  async syncCostByIntegrationId(
    id: number,
    schedulerJobId: string,
    range?: DateRange,
  ) {
    let syncResponse: DiscoveryResponseInterface | undefined

    if (schedulerJobId) {
      syncResponse = {
        status: ScheduleJobStatusEnum.COMPLETED,
        schedulerJobId,
        eventType: ScheduleEventTypeEnum.TRIGGER_JOB_PULL_COST,
      }
    }

    // Step 1: Verify integration exists
    const dbIntegration = await this.prisma.integration.findFirst({
      where: { id, isDeleted: false },
      select: {
        id: true,
        orgId: true,
        userId: true,
      },
    })

    if (!dbIntegration) {
      throw new BadRequestException(
        `Sync Cost By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )
    }

    const { orgId, userId } = dbIntegration

    // Step 2: Check access and fetch integration with auth
    const integration = await this.cloudAuthService.checkAccess(
      orgId,
      userId,
      id,
      ScheduleJobType.PULL_COST,
    )

    // Step 3: Sync costs and handle cache
    try {
      await this.cloudCostService.syncAll(
        integration,
        range ? { start: range.from, end: range.to } : undefined,
      )
      this.deleteCacheDataIntegrationForSetupWizard(orgId, integration.id)
    } catch (error) {
      this.logger.error(`Cost sync failed: ${error.message}`, error.stack)
    }

    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  async syncRecommendationByIntegrationId(id: number, schedulerJobId: string) {
    const syncResponse: DiscoveryResponseInterface = {
      status: ScheduleJobStatusEnum.COMPLETED,
      schedulerJobId,
      eventType: ScheduleEventTypeEnum.TRIGGER_JOB_PULL_RECOMMENDATION,
    }

    const dbIntegration = await this.prisma.integration.findFirst({
      where: { id, isDeleted: false },
    })
    if (!dbIntegration)
      throw new BadRequestException(
        `Sync Recommendation By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )

    const { orgId, userId } = dbIntegration
    const integration = await this.cloudAuthService.checkAccess(
      orgId,
      userId,
      id,
      ScheduleJobType.RECOMMENDATION,
    )
    // sync
    await this.recommendationsService
      .syncByIntegrationId(integration.orgId, integration.id)
      .catch(async (e) => {
        this.logger.error(e)
      })

    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  async syncThresholdObservationByIntegrationId(
    id: number,
    schedulerJobId: string,
  ) {
    const integration = await this.prisma.integration.findFirst({
      where: { id, isDeleted: false },
    })
    if (!integration)
      throw new BadRequestException(
        `Sync Threshold Observation By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )

    const syncResponse: DiscoveryResponseInterface = {
      status: ScheduleJobStatusEnum.COMPLETED,
      schedulerJobId,
      eventType: ScheduleEventTypeEnum.TRIGGER_JOB_SYNC_THRESHOLD_OBSERVATION,
    }
    const { orgId } = integration

    await this.thresholdObservationService.syncByIntegrationId(
      orgId,
      integration.id,
    )

    this.logger.log({
      describe: 'syncThresholdObservationByIntegrationId',
      orgId,
      integrationId: integration.id,
      syncResponse: syncResponse,
    })
  }

  async syncCustomRecommendationGenerationByIntegrationId(
    id: number,
    schedulerJobId: string,
  ) {
    try {
      const integration = await this.prisma.integration.findFirst({
        where: { id, isDeleted: false },
      })
      if (!integration)
        throw new BadRequestException(
          `Sync Custom Recommendation Generation By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
        )

      const { orgId } = integration

      await this.customRecommendationGenerationService.syncByIntegrationId(
        orgId,
        integration.id,
      )
    } catch (error) {
      const syncResponse = {
        status: ScheduleJobStatusEnum.FAILED,
        schedulerJobId,
        error: error?.message,
        eventType:
          ScheduleEventTypeEnum.TRIGGER_JOB_SYNC_CUSTOM_RECOMMENDATION_GENERATION,
      }

      throw error
    }
  }

  async syncResourceMetricsByIntegrationId(
    id: number,
    schedulerJobId: string,
    options?: SyncPerformanceMetricsOptionsDto,
  ) {
    const dbIntegration = await this.prisma.integration.findFirst({
      where: { id, isDeleted: false },
    })
    if (!dbIntegration)
      throw new BadRequestException(
        `Sync Resource Metrics By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )

    const { orgId, userId } = dbIntegration
    const integration = await this.cloudAuthService.checkAccess(
      orgId,
      userId,
      id,
      ScheduleJobType.RESOURCE_METRICS,
    )
    // sync
    await this.resourceMetricsService
      .syncByIntegrationId(integration.orgId, integration.id, options)
      .catch(async (e) => {
        this.logger.error(e)
      })

    return {
      message: InfoMessage.SYNC_JOB_SUBMITTED,
    }
  }

  async syncStatisticsByOrgId(
    orgId: number,
    schedulerJobId: string,
    runAt: Date = moment().toDate(),
  ) {
    try {
      // sync
      await this.statisticService
        .syncByOrgId(
          moment.utc(moment(runAt).startOf('day')),
          moment.utc(moment(runAt).endOf('day')),
          orgId,
        )
        .catch(async (e) => {
          this.logger.error(e)
        })

      return {
        message: InfoMessage.SYNC_JOB_SUBMITTED,
      }
    } catch (e) {
      this.logger.error(
        `Sync statistics by orgId ${orgId} error: ${e?.message}, ${e.stack}`,
      )
      throw e
    }
  }

  async discoverByIntegrationId(
    id: number,
    schedulerJobId: string,
    range?: DateRange,
  ) {
    this.logger.log(
      `🔍 Start discovery job for Integration ID: ${id}, Scheduler Job ID: ${schedulerJobId}`,
    )

    // Step 1: Load integration info
    const dbIntegration = await this.prisma.integration.findFirst({
      where: { id, isDeleted: false },
      select: {
        id: true,
        orgId: true,
        userId: true,
        isSyncHistorical: true,
        integrationType: true,
        provider: true,
      },
    })

    if (!dbIntegration) {
      this.logger.error(`❌ Integration not found: ID ${id}`)
      throw new BadRequestException(
        `Discover By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )
    }

    const { orgId, userId, isSyncHistorical, integrationType, provider } =
      dbIntegration

    this.logger.log(
      `🔍 Integration found: ID ${id}, Provider: ${provider}, Org ID: ${orgId}`,
    )

    // Ignore checking access for discovery job to avoid conflicts
    const integration = await this.cloudAuthService.checkAccess(
      orgId,
      userId,
      id,
      ScheduleJobType.DISCOVERY,
    )

    this.logger.log(
      `✅ Access verified for Integration ID: ${id}, Provider: ${provider}`,
    )

    // Step 2: Handle master account check
    if (await this.cloudAuthService.checkMasterAccount(integration)) {
      this.logger.log(
        `🧬 Detected master account. Creating children accounts...`,
      )
      this.cloudAuthService
        .createChildrenAccount(integration)
        .catch((err) =>
          this.logger.error(
            `Failed to create children accounts: ${err?.message}`,
          ),
        )

      if (integrationType !== IntegrationType.MASTER) {
        this.logger.log(`🔄 Updating integration type to MASTER for ID ${id}`)
        await this.prisma.integration.update({
          where: { id },
          data: { integrationType: IntegrationType.MASTER },
        })

        this.logger.log(`♻️ Clearing integrations cache for org ${orgId}`)
        this.sharedService
          .clearIntegrationsCache(orgId)
          .catch((err) =>
            this.logger.error(
              `Failed to clear integrations cache: ${err?.message}`,
              err.stack,
            ),
          )
      }
    } else {
      this.logger.log(`🔖 Syncing account tags for Integration ID: ${id}`)
      this.syncAccountTags(integration)
    }

    // Step 3: Background syncs
    this.logger.log(`⏳ Triggering background jobs for integration ${id}`)
    this.discoveryCreditByIntegrationId(integration, range)
    this.syncCostBilling(integration, range).catch((err) =>
      this.logger.error(
        `❌ Sync cost billing error: ${err?.message}`,
        err.stack,
      ),
    )
    this.triggerNewDiscoveryFlow(orgId, integration.id).catch((err) =>
      this.logger.error(`❌ Discovery flow error: ${JSON.stringify(err)}`),
    )

    // Step 4: Cloud resources sync
    this.logger.log(`🌐 Syncing cloud resources for Integration ID: ${id}`)
    await this.cloudResourcesService.syncResources(integration)

    // Step 5: Clear caches
    this.logger.log(`🧹 Clearing caches for org ${orgId}`)
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_ASSET_MAPPING_REGION,
      orgId,
    )
    this.redisCacheService.del(cacheKey).catch(this.logger.error)
    this.dataFilterService.renewFilterCache(orgId).catch(this.logger.error)

    //Deprecated
    // this.productMappingService
    //   .resetAllCacheProductNoOfAssetsByOrg(orgId)
    //   .catch(this.logger.error)

    // await this.deleteCacheDataIntegrationForSetupWizard(orgId, integration.id)

    // Step 6: Statistic sync
    // this.logger.log(`📊 Syncing statistics for org ${orgId}`)
    // const startStat = range
    //   ? moment(range.from).startOf('day')
    //   : moment().startOf('day')
    // const endStat = range
    //   ? moment(range.to).endOf('day')
    //   : moment().endOf('day')

    // this.statisticService
    //   .syncByOrgId(moment.utc(startStat), moment.utc(endStat), orgId)
    //   .catch(this.logger.warn)
    // this.k8sClusterService.syncData(integration).catch(this.logger.warn)

    // Step 7: Historical sync
    if (isSyncHistorical) {
      this.logger.log(`📅 Starting historical sync for Integration ID: ${id}`)
      const histStart = moment.utc().subtract(1, 'year').startOf('day').toDate()
      const histEnd = moment.utc().startOf('day').toDate()

      await this.resourceMetricsService
        .syncByIntegrationId(orgId, id, {
          granularity: RecommendationChartGranularityEnum.DAILY,
          startDate: histStart,
          endDate: histEnd,
        })
        .catch(this.logger.error)

      this.thresholdObservationService
        .syncByIntegrationId(orgId, id, {
          startDate: histStart,
          endDate: histEnd,
        })
        .catch(this.logger.error)
    }

    // Step 8: Cost sync
    this.logger.log(`💰 Syncing cloud cost data`)
    await this.cloudCostService
      .syncAll(
        integration,
        range ? { start: range.from, end: range.to } : undefined,
      )
      .catch(this.logger.error)

    await this.costDailyService.calculateAverageCostByIntegrationWithARange(
      moment().subtract(1, 'day').toDate(),
      moment().toDate(),
      integration.id,
    )

    if (isSyncHistorical) {
      this.logger.log(
        `✔️ Marking historical sync complete for Integration ID: ${id}`,
      )
      this.update(orgId, userId, id, { isSyncHistorical: false }).catch(
        this.logger.log,
      )
    }

    // Step 9: Recommendations
    try {
      this.logger.log(`💡 Syncing recommendations for Integration ID: ${id}`)
      const jobPromises = await this.recommendationsService.syncAll(integration)
      const limit = pLimit(5)
      await Promise.all(jobPromises.map((p) => limit(() => p)))

      this.recommenderInsight
        .syncByIntegrationId(orgId, integration.id)
        .catch(this.logger.error)
    } catch (err) {
      this.logger.error(`Recommendation sync failed`, err)
    }

    // Step 10: AWS Tag Caching
    if (provider === CloudProvider.AWS) {
      this.logger.log(`📦 Caching AWS tags for Integration ID: ${id}`)
      await this.cloudResourcesService.cacheAllAWSTags(orgId, integration)
    }

    this.logger.log(`✅ Completed discovery job for Integration ID: ${id}`)
    return { message: InfoMessage.SYNC_JOB_SUBMITTED }
  }

  async discoveryK8sClusterByIntegrationId(id: number) {
    const integration = await this.prisma.integration.findFirst({
      where: { id, isDeleted: false },
    })
    if (!integration)
      throw new BadRequestException(
        `Discover By IntegrationId ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )
    try {
      await this.k8sClusterService.syncData(integration)
    } catch (err) {
      this.logger.error('K8s discovery by integration', err)
    }
  }

  async tagPolicyByOrg(
    policyId: number,
    orgId: number,
    schedulerJobId: string,
  ) {
    this.cloudResourcesService
      .startSyncPolicy(orgId, policyId ? [policyId] : [])
      .catch((e) => {
        this.logger.error(e)
      })
  }

  async migrateAllIntegrationsAccesses(dto: MigrateAllIntegrationsAccessesDto) {
    const { orgIds, providers, integrationIds } = dto

    const whereClause: Prisma.IntegrationWhereInput = {
      isDeleted: false,
      isConnected: true,
    }
    if (orgIds && orgIds.length > 0) {
      whereClause.orgId = { in: orgIds }
    }
    if (providers && providers.length > 0) {
      whereClause.provider = { in: providers }
    }

    if (integrationIds && integrationIds.length > 0) {
      whereClause.id = { in: integrationIds }
    }

    const integrations = await this.prisma.integration.findMany({
      where: whereClause,
    })

    if (integrations.length === 0) {
      this.logger.error('No integration found')
      return
    }

    const imaps = integrations.map((i) => {
      this.jobInfoService
        .createJobWithAllResourceTypes(i.id)
        .catch((err) => this.logger.error(err))
    })
    await Promise.allSettled(imaps)
  }

  async updateAllIntegrationJobs() {
    const integrations = await this.prisma.integration.findMany({
      where: {
        isDeleted: false,
      },
    })
    for (const integration of integrations) {
      this.logger.log(`Check jobs of integration: ${integration.name}`)
      try {
        await this.updateMissingScheduleJobs(integration.orgId, integration.id)
        // Delay 5s to avoid too many requests to the discovery service
        await new Promise((resolve) => setTimeout(resolve, 5000))
      } catch (e) {
        this.logger.error(e)
      }
    }
  }

  /**
   *
   * @param orgId
   * @param integrationId
   */
  async updateMissingScheduleJobs(orgId: number, integrationId: number) {
    const jobTypes = [
      ScheduleJobType.DISCOVERY,
      ScheduleJobType.PULL_COST,
      ScheduleJobType.RECOMMENDATION,
      ScheduleJobType.RESOURCE_METRICS,
      ScheduleJobType.THRESHOLD_OBSERVATION,
      ScheduleJobType.CUSTOM_RECOMMENDATION_GENERATION,
    ]
    const jobs = await this.jobScheduleService.findAllScheduleJob(
      orgId,
      {
        integrationId,
      },
      false,
      jobTypes,
    )
    const existingJobs = jobs.map((j) => ScheduleJobType[j.jobType])

    for (const job of jobTypes) {
      if (!existingJobs.includes(job)) {
        this.logger.warn(`Creating new job: ${job}`)
        let config: any

        if (job === ScheduleJobType.STATISTICS) {
          config = {
            objectId: orgId,
            name: '[Statistics] System',
            description: 'This is automatically created for new integration.',
            jobType: 'STATISTICS',
            timezone: 'Asia/Ho_Chi_Minh',
            timing: {
              frequency: 'daily',
              hours: [STATISTIC_JOB_HOUR_START],
              minutes: [STATISTIC_JOB_MINUTE_START],
            },
          }
        } else {
          const minutes = NumberUtils.randomNumber(15, 59)
          const hours = NumberUtils.randomNumber(7, 12)
          config = this.jobFactory.getDailyConfig(
            orgId,
            integrationId,
            job,
            [minutes],
            [hours],
          )
        }

        await this.jobScheduleService
          .createExternalScheduleJob(orgId, 'SYSTEM', config)
          .catch((e) => this.logger.error(e))
      }
    }
  }

  private async markWatchedDemoByOrganizationId(orgId: number) {
    HttpUtils.postJson(
      `${process.env.IAM_API_URI}/organizations/is-watched-demo`,
      { organizationId: orgId },
      {},
    )
      .then(() => {
        this.logger.log(`Marked watched demo for organization: ${orgId}`)
      })
      .catch((err) => this.logger.error(err))
  }

  private getDiscoveryV2Endpoint(orgId: number) {
    if (process.env.DRL_ORG_ID && orgId === Number(process.env.DRL_ORG_ID)) {
      return process.env.DISCOVERY_API_URI_DRL
    }
    return process.env.DISCOVERY_API_URI
  }

  private async triggerNewDiscoveryFlow(orgId: number, accountId: number) {
    const endpoint = this.getDiscoveryV2Endpoint(orgId)
    HttpUtils.postJson(
      `${endpoint}/api/discovery`,
      { tenant_id: orgId, account_id: accountId },
      {},
    )
      .then(() => {
        this.logger.log(`Triggered discovery on account id: ${accountId}`)
      })
      .catch((err) =>
        this.logger.error(
          `Error when trigger new discovery flow: ${JSON.stringify(err)}`,
        ),
      )
  }

  private async checkAndSetWatchedDemoByOrganizationId(orgId: number) {
    const count = await this.prisma.integration.count({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
      },
    })
    if (count === 0) await this.markWatchedDemoByOrganizationId(orgId)
  }

  async getAccountsByIds(
    ids: Array<number>,
    select: Prisma.IntegrationSelect = { id: true, name: true },
  ): Promise<any> {
    // check length of ids
    if (!ids || ids.length === 0) return []

    return await this.prisma.integration.findMany({
      where: {
        id: {
          in: ids,
        },
        isDeleted: false,
      },
      select,
    })
  }

  async findAllForSetupWizard(
    orgId: number,
    dto: FindAllIntegrationForSetupWizardDto,
  ): Promise<FindAllIntegrationForSetupWizardOutput[]> {
    const { provider, integrationId } = dto

    try {
      const integrations = await this.prisma.integration.findMany({
        where: {
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          id: {
            equals: integrationId || undefined,
          },
          provider: {
            equals: provider || undefined,
          },
        },
        include: {
          jobInfo: {
            include: {
              resourceType: {
                include: {
                  category: true,
                },
              },
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      })

      const gcpIntegration = integrations.filter(
        (item) => item.provider === CloudProvider.GCP,
      )

      const nonGcpIntegration = integrations.filter(
        (item) => item.provider !== CloudProvider.GCP,
      )

      const promises = nonGcpIntegration.map((integration) =>
        this.getIntegrationForSetupWizard(orgId, integration),
      )
      const nonGcpResults = await Promise.all(promises)
      const gcpResults = await this.getGcpProjectCost(gcpIntegration, orgId)

      return [...nonGcpResults, ...gcpResults]
    } catch (e) {
      throw new InternalServerErrorException(
        `Failed to get integration for setup wizard orgId - ${orgId} - ${e}`,
      )
    }
  }

  async getGcpProjectCost(
    integrations: Integration[],
    orgId: number,
  ): Promise<FindAllIntegrationForSetupWizardOutput[]> {
    const groupIntegrations = integrations.reduce((res, curr) => {
      const { parentName } = curr
      if (!res[parentName]) {
        res[parentName] = []
      }
      res[parentName].push(curr)
      return res
    }, {} as { [key: string]: Integration[] })

    const promises = Object.keys(groupIntegrations).map(
      async (integrationName) => {
        const listIntegrations = groupIntegrations[integrationName]
        const aggregate = listIntegrations.reduce(
          (res, cur) => {
            res.isConnected = res.isConnected && cur.isConnected
            res.listMessages.push(cur?.message)
            if (
              this.getIntegrationStatusPriority(cur.status) >
              this.getIntegrationStatusPriority(res.status)
            ) {
              res.status = cur.status
            }
            return res
          },
          {
            isConnected: true,
            listMessages: [],
            status: IntegrationStatus.ACTIVE as IntegrationStatus,
          },
        )
        const data = await this.getGcpGroupData(listIntegrations, orgId)

        return {
          id: listIntegrations[0].id,
          name: integrationName,
          message: aggregate.listMessages[0],
          provider: CloudProvider.GCP,
          isConnected: aggregate.isConnected,
          integrationMethod: listIntegrations[0].integrationMethod,
          integrationType: IntegrationType.MASTER,
          status: aggregate.status,
          data,
        }
      },
    )
    try {
      return Promise.all(promises)
    } catch (e) {
      throw new InternalServerErrorException(
        `Failed to get GCP integration for setup wizard orgId, err: ${e}`,
      )
    }
  }

  transformCachedIntegrations(
    integrations: IntegrationSafeOutput[],
  ): IntegrationSafeOutput[] {
    integrations.forEach((i) => {
      if (i.createdAt) i.createdAt = moment.utc(i.createdAt).toDate()
      if (i.updatedAt) i.updatedAt = moment.utc(i.updatedAt).toDate()

      if (i.lastSyncedTime) {
        i.lastSyncedTime = moment.utc(i.lastSyncedTime).toDate()
      }

      if (i.lastConnectionTriggeredAt) {
        i.lastConnectionTriggeredAt = moment
          .utc(i.lastConnectionTriggeredAt)
          .toDate()
      }

      i.jobInfo?.forEach((ji) => {
        if (ji.createdAt) ji.createdAt = moment.utc(ji.createdAt).toDate()
        if (ji.updatedAt) ji.updatedAt = moment.utc(ji.updatedAt).toDate()
      })

      i.children?.forEach((c) => {
        if (c.createdAt) c.createdAt = moment.utc(c.createdAt).toDate()
        if (c.updatedAt) c.updatedAt = moment.utc(c.updatedAt).toDate()

        if (c.lastConnectionTriggeredAt) {
          c.lastConnectionTriggeredAt = moment
            .utc(c.lastConnectionTriggeredAt)
            .toDate()
        }

        if (c.lastSyncedTime)
          c.lastSyncedTime = moment.utc(c.lastSyncedTime).toDate()
      })
    })

    return integrations
  }

  async getGcpGroupData(
    integrations: Integration[],
    orgId: number,
  ): Promise<IntegrationSetupWizardDatum[]> {
    const totalProjectCount = integrations.length
    let totalProjectCost: any
    const integartionIds = integrations.map((item) => item.id).sort()
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_INTEGRATION_DATA_FOR_SETUP_WIZARD,
      orgId,
      integartionIds[0],
    )
    let cachedData: any
    let isUpdateCache = false
    try {
      cachedData = await this.redisCacheService.get(cacheKey)
    } catch (e) {
      this.logger.error(e?.message, e.stack)
    }
    if (cachedData) {
      totalProjectCost = cachedData
    } else {
      let syncAssetStatus = false
      const unfinishedDiscoveryJobMemberIntegrations =
        await this.prisma.integration.findMany({
          where: {
            orgId,
            id: {
              in: integartionIds,
            },
            isDeleted: false,
            jobInfo: {
              some: {
                resourceType: {
                  category: {
                    type: {
                      in: [ResourceCategoryTypesEnum.CLOUD_COST],
                    },
                  },
                },
                status: {
                  in: [JobStatus.IN_PROGRESS],
                },
              },
            },
          },
          include: {
            jobInfo: true,
          },
        })
      syncAssetStatus = unfinishedDiscoveryJobMemberIntegrations.length > 0

      if (syncAssetStatus) {
        totalProjectCost = undefined
      } else {
        const fromDate = moment().utc().startOf('month').toDate()
        const toDate = moment().utc().startOf('day').toDate()
        const costBilling = await this.prisma.costBilling.aggregate({
          where: {
            jobInfo: {
              integration: {
                orgId,
                id: {
                  in: integartionIds,
                },
                isDeleted: false,
              },
            },
            date: {
              gte: fromDate,
              lt: toDate,
            },
          },
          _sum: {
            amountInUsd: true,
          },
        })
        totalProjectCost = costBilling._sum.amountInUsd
        isUpdateCache = true
      }
    }

    if (isUpdateCache) {
      // Update cache data
      // ? The default expiration time of the cache is 5 seconds. Reference: https://docs.nestjs.com/techniques/caching
      // TODO: Find a suitable cache expiration time.
      this.redisCacheService
        .set(cacheKey, totalProjectCost, { ttl: DURATION._5_MIN_S })
        .catch((err) =>
          this.logger.error(`Update cache key ${cacheKey} failed - ${err}`),
        )
    }

    return [
      {
        type: SetupWizardIntegrationDataTypeEnum.TOTAL_PROJECT,
        value: totalProjectCount,
      },
      {
        type: SetupWizardIntegrationDataTypeEnum.TOTAL_COST,
        value: totalProjectCost,
      },
    ]
  }

  getIntegrationStatusPriority(status: IntegrationStatus) {
    const priority = {
      ACTIVE: 1,
      INITIALIZING: 2,
      INACTIVE: 3,
      UNCONFIRMED: 4,
      ERROR: 5,
    }
    return priority[status]
  }

  private async getIntegrationForSetupWizard(
    orgId: number,
    integration: Integration & {
      jobInfo: (JobInfo & {
        resourceType: ResourceType & {
          category: ResourceCategory
        }
      })[]
    },
  ): Promise<FindAllIntegrationForSetupWizardOutput> {
    try {
      let totalAssetsCount = 0
      let totalAssetsCountByRunning = 0
      let totalAccruedCostByIntegration = 0
      let totalAssetsCountByAlertStopped = 0
      let totalMemberAccountsCount = 0
      let data: IntegrationSetupWizardDatum[] = []

      let syncAssetStatus = false
      let syncCostStatus = false
      let isUpdateCache = false

      const { id, jobInfo, status, integrationType } = integration
      const cacheKey = RedisCacheUtils.buildKey(
        CACHE_KEY_INTEGRATION_DATA_FOR_SETUP_WIZARD,
        orgId,
        integration.id,
      )

      if (integrationType === IntegrationType.MASTER) {
        let cache: any
        try {
          cache = await this.redisCacheService.get(cacheKey)
        } catch (e) {
          this.logger.error(e?.message, e.stack)
        }

        if (cache?.totalAccruedCostByIntegration) {
          totalAccruedCostByIntegration = cache.totalAccruedCostByIntegration
        } else {
          // TODO: check if assets syncing is in progress or not

          const unfinishedDiscoveryJobMemberIntegrations =
            await this.prisma.integration.findMany({
              where: {
                orgId,
                parentId: id,
                isDeleted: false,
                jobInfo: {
                  some: {
                    resourceType: {
                      category: {
                        type: {
                          in: [
                            ResourceCategoryTypesEnum.CLOUD_RESOURCE,
                            ResourceCategoryTypesEnum.CLOUD_COST,
                          ],
                        },
                      },
                    },
                    status: {
                      in: [JobStatus.IN_PROGRESS],
                    },
                  },
                },
              },
              include: {
                jobInfo: true,
              },
            })

          syncAssetStatus = unfinishedDiscoveryJobMemberIntegrations.length > 0

          if (syncAssetStatus) {
            totalAccruedCostByIntegration = undefined
          } else {
            const assets = await this.prisma.resourceData.aggregate({
              where: {
                isDeleted: false,
                jobInfo: {
                  integration: {
                    orgId,
                    parentId: id,
                    isDeleted: false,
                  },
                },
              },
              _sum: {
                accruedCost: true,
              },
            })
            totalAccruedCostByIntegration = assets._sum.accruedCost
            isUpdateCache = true
          }
        }

        // Calculate total member account
        totalMemberAccountsCount = await this.prisma.integration.count({
          where: {
            orgId,
            parentId: id,
            integrationType: IntegrationType.MEMBER,
            isDeleted: false,
          },
        })

        data = [
          {
            type: SetupWizardIntegrationDataTypeEnum.TOTAL_MEMBER,
            value: totalMemberAccountsCount,
          },
          {
            type: SetupWizardIntegrationDataTypeEnum.TOTAL_COST,
            value: totalAccruedCostByIntegration,
          },
        ]
      } else {
        // Aggregate syncing status for Assets and Cost
        jobInfo?.forEach((item) => {
          if (
            item?.resourceType?.category?.type ===
              ResourceCategoryTypesEnum.CLOUD_RESOURCE &&
            item.status === JobStatus.IN_PROGRESS
          ) {
            syncAssetStatus = true
          }
          if (
            item?.resourceType?.category?.type ===
              ResourceCategoryTypesEnum.CLOUD_COST &&
            item?.resourceType?.name === CostTypesEnum.COST_COMMON &&
            item.status === JobStatus.IN_PROGRESS
          ) {
            syncCostStatus = true
          }
        })

        if (
          status === IntegrationStatus.INITIALIZING ||
          jobInfo?.length === 0
        ) {
          syncAssetStatus = true
          syncCostStatus = true
        }

        // Get Data from cache
        let cache = null

        try {
          cache = await this.redisCacheService.get(cacheKey)
        } catch (e) {
          this.logger.error(e?.message, e.stack)
        }

        if (syncAssetStatus) {
          totalAssetsCount = undefined
          totalAssetsCountByRunning = undefined
          totalAssetsCountByAlertStopped = undefined

          // Sync asset => Waiting sync cost
          syncCostStatus = true
        } else {
          if (
            cache?.totalAssetsCount &&
            cache?.totalAssetsCountByRunning &&
            cache?.totalAssetsCountByAlertStopped
          ) {
            totalAssetsCount = cache?.totalAssetsCount
            totalAssetsCountByRunning = cache?.totalAssetsCountByRunning
            totalAssetsCountByAlertStopped =
              cache?.totalAssetsCountByAlertStopped
          } else {
            const totalAssetsCountPromise = this.prisma.resourceData.count({
              where: {
                jobInfo: {
                  integration: {
                    orgId,
                    isDeleted: false,
                  },
                  integrationId: {
                    equals: id,
                  },
                },
                isDeleted: false,
              },
            })
            const totalAssetsCountByRunningPromise =
              await this.prisma.resourceData.count({
                where: {
                  jobInfo: {
                    integration: {
                      orgId,
                      isDeleted: false,
                    },
                    integrationId: {
                      equals: id,
                    },
                  },
                  resourceState: ResourceDataState.RUNNING,
                  isDeleted: false,
                },
              })

            const listPromises = await Promise.all([
              totalAssetsCountPromise,
              totalAssetsCountByRunningPromise,
            ])

            totalAssetsCount = listPromises[0]
            totalAssetsCountByRunning = listPromises[1]

            totalAssetsCountByAlertStopped =
              totalAssetsCount - totalAssetsCountByRunning

            // Enable flag update cache
            isUpdateCache = true
          }
        }

        if (syncCostStatus) {
          totalAccruedCostByIntegration = undefined
        } else {
          if (cache?.totalAccruedCostByIntegration) {
            totalAccruedCostByIntegration = cache?.totalAccruedCostByIntegration
          } else {
            const resourceData = await this.prisma.resourceData.aggregate({
              where: {
                jobInfo: {
                  integration: {
                    orgId,
                    isDeleted: false,
                  },
                  integrationId: {
                    equals: id,
                  },
                },
                isDeleted: false,
              },
              _sum: {
                accruedCost: true,
              },
            })

            totalAccruedCostByIntegration = resourceData._sum.accruedCost

            // Enable flag update cache
            isUpdateCache = true
          }
        }
        data = [
          {
            type: SetupWizardIntegrationDataTypeEnum.TOTAL_ASSETS,
            value: totalAssetsCount,
          },
          {
            type: SetupWizardIntegrationDataTypeEnum.RUNNING,
            value: totalAssetsCountByRunning,
          },
          {
            type: SetupWizardIntegrationDataTypeEnum.ALERT_STOP,
            value: totalAssetsCountByAlertStopped,
          },
          {
            type: SetupWizardIntegrationDataTypeEnum.TOTAL_COST,
            value: totalAccruedCostByIntegration,
          },
        ]
      }

      if (isUpdateCache) {
        // Update cache data
        // ? The default expiration time of the cache is 5 seconds. Reference: https://docs.nestjs.com/techniques/caching
        // TODO: Find a suitable cache expiration time.
        this.redisCacheService
          .set(
            cacheKey,
            {
              totalAssetsCount,
              totalAssetsCountByRunning,
              totalAssetsCountByAlertStopped,
              totalAccruedCostByIntegration,
            },
            { ttl: DURATION._5_MIN_S },
          )
          .catch((err) =>
            this.logger.error(`Update cache key ${cacheKey} failed - ${err}`),
          )
      }

      return {
        id: integration.id,
        name: integration.name,
        message: integration.message,
        provider: integration.provider,
        isConnected: integration.isConnected,
        integrationMethod: integration.integrationMethod,
        integrationType: integration.integrationType,
        status: integration.status,
        data,
      }
    } catch (error) {
      throw `Get Integration For Setup Wizard: orgId - ${orgId} - integration: ${integration.id} - ${integration.name}  ${error}`
    }
  }

  async deleteCacheDataIntegrationForSetupWizard(
    orgId: number,
    integartionId: number,
  ) {
    // Remove cache
    const cacheKey = RedisCacheUtils.buildKey(
      CACHE_KEY_INTEGRATION_DATA_FOR_SETUP_WIZARD,
      orgId,
      integartionId,
    )
    this.redisCacheService
      .del(cacheKey)
      .catch((e) =>
        this.logger.error(
          `Delete cache ${cacheKey} error: ${e?.message}, ${e.stack}`,
        ),
      )
  }

  async retryErrorJob() {
    try {
      const integrations = await this.prisma.integration.findMany({
        where: {
          ...VALID_INTEGRATION_WHERE,
          jobInfo: {
            some: {
              status: JobStatus.ERROR,
              isDeleted: false,
            },
          },
          status: {
            not: {
              equals: IntegrationStatus.INACTIVE,
            },
          },
        },
        include: {
          jobInfo: {
            select: {
              resourceType: {
                select: {
                  name: true,
                  category: true,
                },
              },
              status: true,
            },
          },
        },
      })

      for (const i of integrations) {
        const { jobInfo, name, id, orgId, userId } = i
        try {
          const integration = await this.cloudAuthService.checkAccess(
            orgId,
            userId,
            id,
          )
          for (const job of jobInfo) {
            const { resourceType, status } = job
            if (status === JobStatus.ERROR) {
              const { category } = resourceType
              switch (category.type) {
                case ResourceCategoryTypesEnum.CLOUD_RESOURCE: {
                  this.logger.log(
                    `Retry Error Job: Category - ${category.type} Type ${resourceType.name} - orgId: ${orgId} - Integration: ${id} - ${name}`,
                  )
                  this.cloudResourcesService
                    .syncResources(
                      integration,
                      resourceType.name as ResourceTypeEnum,
                    )
                    .catch((e) => {
                      this.logger.warn(
                        `Failed to retry Job: CLOUD_RESOURCE OrgId: ${orgId} - Integration: ${id} - type ${resourceType.name} ${e}`,
                      )
                    })
                  break
                }

                case ResourceCategoryTypesEnum.CLOUD_COST: {
                  this.logger.log(
                    `Retry Error Job: Category - ${category.type} Type ${resourceType.name} - orgId: ${orgId} - Integration: ${id} - ${name}`,
                  )
                  await this.cloudCostService
                    .syncAll(
                      integration,
                      null,
                      resourceType.name as ResourceTypeEnum,
                    )
                    .catch((e) => {
                      this.logger.warn(
                        `Failed to retry Job: COST OrgId: ${orgId} - Integration: ${id} - type ${resourceType.name} ${e}`,
                      )
                    })
                  break
                }

                case ResourceCategoryTypesEnum.METRICS: {
                  this.logger.log(
                    `Retry Error Job: Category - ${category.type} Type ${resourceType.name} - orgId: ${orgId} - Integration: ${id} - ${name}`,
                  )
                  this.resourceMetricsService
                    .syncByIntegrationId(
                      integration.orgId,
                      integration.id,
                      null,
                      resourceType.name as ResourceTypeEnum,
                    )
                    .catch((e) => {
                      this.logger.warn(
                        `Failed to retry Job: METRICS OrgId: ${orgId} - Integration: ${id} - type ${resourceType.name} ${e}`,
                      )
                    })
                  break
                }

                case ResourceCategoryTypesEnum.RECOMMENDATION: {
                  this.logger.log(
                    `Retry Error Job: Category - ${category.type} Type ${resourceType.name} - orgId: ${orgId} - Integration: ${id} - ${name}`,
                  )
                  this.recommendationsService
                    .syncAll(
                      integration,
                      null,
                      resourceType.name as ResourceTypeEnum,
                    )
                    .catch((e) => {
                      this.logger.warn(
                        `Failed to retry Job: RECOMMENDATION OrgId: ${orgId} - Integration: ${id} - type ${resourceType.name} ${e}`,
                      )
                    })
                  break
                }

                default:
                  break
              }
            }
          }
        } catch (err) {
          this.logger.warn(
            `Retry job failed! orgId: ${orgId} - id: ${id} - name: ${name}! ${err}`,
          )
        }
      }
    } catch (error) {
      this.logger.error(`Retry job failed! ${error}`)
    }
  }

  async getAccountOverview(
    user: CurrentUserInterface,
  ): Promise<AccountSettingOverview> {
    const { orgId } = user
    const intergrations = await this.prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
        status: IntegrationStatus.ACTIVE,
      },
    })
    const groupByProviders = _.groupBy(intergrations, 'provider')
    const providers = []
    Object.keys(groupByProviders).forEach((provider) => {
      const item: AccountSettingOverviewProvider = {
        provider: provider as CloudProviderEnum,
        count: groupByProviders[provider].length,
      }
      providers.push(item)
    })

    const sortByUpdate = _.sortBy(intergrations, 'updatedAt', 'desc')
    const lastUpdated = sortByUpdate?.length
      ? moment(sortByUpdate[0].updatedAt).toISOString()
      : ''

    const totalAsset = await this.prisma.resourceData.count({
      where: {
        jobInfo: {
          integration: {
            orgId,
            isDeleted: false,
          },
        },
        isDeleted: false,
      },
    })

    const totalMaster = intergrations.filter(
      (i) => i.integrationType === IntegrationType.MASTER,
    ).length

    const totalMember = intergrations.length - totalMaster

    return {
      providers,
      lastUpdated,
      totalAsset,
      totalMaster,
      totalMember,
    }
  }

  // TODO: It's a trigger snapshoot at local
  async syncPerspectiveAndCommonServicByManualJob(
    orgId: number,
    range: DateRange,
    isGetFromConsole?: boolean,
  ) {
    await this.snapshotCommonServiceService
      .syncCommonServiceDailyCost(Number(orgId), false, [], range)
      .catch((error) => {
        this.logger.error(error)
      })

    this.logger.log(`Common service job done: ${orgId}`)

    const productQuery = `
    select p.id from platform_iam."Product" p
    where p."organizationId" = ${orgId}
    and p."isDeleted" = false
    `
    const result = await this.prisma
      .connectSlaveDB()
      .$queryRawUnsafe<{ id: number }[]>(productQuery)
    const productIds = result.map((p) => p.id)

    await this.snapshotProductService
      .syncProductDailyCost(
        Number(orgId),
        false,
        productIds,
        range,
        isGetFromConsole,
      )
      .catch((error) => {
        this.logger.error(error)
      })

    this.logger.log(`Product/Customer job done: ${orgId}`)

    // update allocation
    // if (process.env.DRL_ORG_ID && orgId === Number(process.env.DRL_ORG_ID)) {
    //   // currently only DRL use this feature
    //   // TODO: will discuss with Product team to enable this feature for other orgs
    //   await this.commonCostAllocatonSevice.autoCreateCommonCostAllocationForDRL(
    //     range,
    //   )
    //   await this.snapshotProductService.refreshViewSpendTrend()
    // }
  }

  async syncCreditDiscountByManualJob(orgId: number, range: DateRange) {
    // Discovery credit discount
    this.triggerSyncCreditDiscount(orgId, range).catch((error) => {
      this.logger.log(`_triggerSyncCreditDiscount ${orgId}`)
      this.logger.error(error)
    })
  }

  async dailyDemoData() {
    const orgId = +process.env.DEMO_ORG_ID
    const userId = +process.env.DEMO_ADMIN_ID
    const _this = this

    const amountRandom = () => {
      return +_.random(0.5, 70, true).toFixed(2)
    }

    const randomData = (from, to, float = true) => {
      return +_.random(from, to, float).toFixed(2)
    }

    const dailyContainerCost = async (integration) => {
      const pods = await _this.k8sPrisma.k8sPod.findMany({
        where: {
          k8sCluster: {
            integrationId: integration.id,
            isDeleted: false,
          },
          isDeleted: false,
        },
        include: {
          k8sNamespace: true,
        },
      })
      for (let i = 0; i < pods.length; i++) {
        const pod = pods[i]
        const podsCost = []
        const podsUtilization = []
        const namespacesCost = []

        for (let j = 0; j < 24; j++) {
          const costCPU = _.random(0.2, 1)
          const costRam = _.random(0.1, 0.6)
          const startTime = moment().subtract(j, 'hour').utc().toDate()
          const podCostData: any = {
            cpuCost: costCPU,
            cpuEfficiency: 0,
            efficiency: 0,
            gpuCost: 0,
            ramCost: costRam,
            ramEfficiency: 0,
            pvCost: 0,
            networkCost: 0,
            sharedCost: 0,
            totalCost: costCPU + costRam,
            podId: pod.id,
            startTime: startTime,
            endTime: startTime,
            externalCost: 0,
            cpuCoreUsageAverage: 0,
            cpuCoreRequestAverage: 0,
            ramByteUsageAverage: 0,
            ramByteRequestAverage: 0,
          }
          podsCost.push(podCostData)
          const podUtilizationData: any = {
            cpu: _.random(300, 800),
            mem: _.random(1010192978724, 4038184254029),
            createdAt: startTime,
            k8sPodId: pod.id,
          }
          podsUtilization.push(podUtilizationData)

          const namespaceCostData: any = {
            cpuCost: costCPU,
            cpuEfficiency: 0,
            efficiency: 0,
            gpuCost: 0,
            ramCost: costRam,
            ramEfficiency: 0,
            pvCost: 0,
            networkCost: 0,
            sharedCost: 0,
            totalCost: costCPU + costRam,
            namespaceId: pod.k8sNamespace.id,
            startTime: startTime,
            endTime: startTime,
            externalCost: 0,
            cpuCoreUsageAverage: 0,
            cpuCoreRequestAverage: 0,
            ramByteUsageAverage: 0,
            ramByteRequestAverage: 0,
          }
          namespacesCost.push(namespaceCostData)
        }

        this.logger.debug({
          describe: '_PodCost_Daily',
          integration: integration.name,
          count: podsCost.length,
        })

        await _this.k8sPrisma.k8sPodCost.createMany({
          data: podsCost,
          skipDuplicates: true,
        })

        this.logger.debug({
          describe: '_PodUtilization_Daily',
          integration: integration.name,
          count: podsUtilization.length,
        })

        await _this.k8sPrisma.k8sPodUtilization.createMany({
          data: podsUtilization,
          skipDuplicates: true,
        })

        this.logger.debug({
          describe: '_NamespaceCost_Daily',
          integration: integration.name,
          count: namespacesCost.length,
        })

        await _this.k8sPrisma.k8sNamespaceCost.createMany({
          data: namespacesCost,
          skipDuplicates: true,
        })
      }
    }

    const dailyCost = async (integration) => {
      const resourceData = await _this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            jobInfo: {
              integrationId: integration.id,
            },
          },
        })

      const jobDaily = await _this.prisma.jobInfo.findFirst({
        where: {
          integrationId: integration.id,
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
          resourceType: {
            is: {
              categoryId: {
                equals: RESOURCE_CATEGORY_IDS.COST,
              },
              name: ResourceTypeEnum.COST_DAILY,
            },
          },
        },
        include: {
          resourceType: true,
          integration: true,
        },
      })

      if (resourceData.length && jobDaily) {
        const date = moment()
          .utc()
          .set('hour', 0)
          .set('minute', 0)
          .set('second', 0)
          .set('millisecond', 0)
          .toDate()
        for (let i = 0; i < resourceData.length; i++) {
          const resource = resourceData[i]
          // daily cost
          let amount = amountRandom() * 0.35

          // 7 vs 22 for anomaly
          if (date.getDate() === 7 || date.getDate() === 22) {
            amount = amountRandom() * 8
          }

          const option: CostDailyCreateManyInput = {
            cloudId: resource.cloudId,
            jobInfoId: jobDaily.id,
            startDate: date,
            endDate: date,
            amount: amount,
            amountInUsd: amount,
            currencyUnit: 'USD',
          }
          try {
            await _this.prisma.costDaily.create({
              data: option,
            })
          } catch (err) {
            this.logger.error(err)
          }
        }
        this.logger.debug(`Cost daily for ${integration.provider}`)
      }
    }

    const METRIC_TYPE = {
      CPU_UTILIZATION: 'CpuUtilizationMetrics',
      MEMORY_USAGE: 'MemoryUsageMetrics',
      NETWORK_IN: 'NetworkInMetrics',
      NETWORK_OUT: 'NetworkOutMetrics',
      DISK_READ_OPS: 'DiskReadOpsMetrics',
      DISK_WRITE_OPS: 'DiskWriteOpsMetrics',
      DISK_READ_BYTES: 'DiskReadBytesMetrics',
      DISK_WRITE_BYTES: 'DiskWriteBytesMetrics',
      VOLUME_READ_BYTES: 'VolumeReadBytesMetrics',
      VOLUME_WRITE_BYTES: 'VolumeWriteBytesMetrics',
      LOAD_BALANCER_PUBLIC_TRAFFIC_IN: 'LoadBalancerPublicTrafficIn',
      LOAD_BALANCER_PUBLIC_TRAFFIC_OUT: 'LoadBalancerPublicTrafficOut',
    }

    const dailyMetric = async (integration) => {
      const fakeMetrics = [
        ResourceTypeEnum.CE_INSTANCE,
        ResourceTypeEnum.CE_VOLUME,
        ResourceTypeEnum.CE_LOAD_BALANCER,
      ]

      for (let i = 0; i < fakeMetrics.length; i++) {
        await metricResource(integration, fakeMetrics[i])
      }
    }

    const getAvgValue = (metricsType) => {
      switch (metricsType) {
        case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
          return randomData(10, 25, true)
        case PerformanceMetricsTypeEnum.NETWORK_IN:
        case PerformanceMetricsTypeEnum.NETWORK_OUT:
        case PerformanceMetricsTypeEnum.MEMORY_USAGE:
        case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
        case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
        case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
        case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
          return randomData(10000, 25000, true)
        case PerformanceMetricsTypeEnum.DISK_READ_OPS:
        case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
          return randomData(1000, 9000, true)
        default:
          return 'n/a'
      }
    }

    const getMinValue = (metricsType) => {
      switch (metricsType) {
        case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
          return randomData(1, 9, true)
        case PerformanceMetricsTypeEnum.NETWORK_IN:
        case PerformanceMetricsTypeEnum.NETWORK_OUT:
        case PerformanceMetricsTypeEnum.MEMORY_USAGE:
        case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
        case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
        case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
        case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
          return randomData(1000, 9000, true)
        case PerformanceMetricsTypeEnum.DISK_READ_OPS:
        case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
          return randomData(1000, 9000, true)
        default:
          return 'n/a'
      }
    }

    const getMaxValue = (metricsType) => {
      switch (metricsType) {
        case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
          return randomData(25, 50, true)
        case PerformanceMetricsTypeEnum.NETWORK_IN:
        case PerformanceMetricsTypeEnum.NETWORK_OUT:
        case PerformanceMetricsTypeEnum.MEMORY_USAGE:
        case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
        case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
        case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
        case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
          return randomData(25000, 50000, true)
        case PerformanceMetricsTypeEnum.DISK_READ_OPS:
        case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
          return randomData(25000, 50000, true)
        default:
          return 'n/a'
      }
    }

    const getUnit = (metricsType) => {
      switch (metricsType) {
        case PerformanceMetricsTypeEnum.CPU_UTILIZATION:
          return 'percent'
        case PerformanceMetricsTypeEnum.NETWORK_IN:
        case PerformanceMetricsTypeEnum.NETWORK_OUT:
        case PerformanceMetricsTypeEnum.MEMORY_USAGE:
        case PerformanceMetricsTypeEnum.DISK_READ_BYTES:
        case PerformanceMetricsTypeEnum.DISK_WRITE_BYTES:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_IN:
        case PerformanceMetricsTypeEnum.LOAD_BALANCER_PUBLIC_TRAFFIC_OUT:
        case PerformanceMetricsTypeEnum.VOLUME_READ_BYTES:
        case PerformanceMetricsTypeEnum.VOLUME_WRITE_BYTES:
          return 'bytes'
        case PerformanceMetricsTypeEnum.DISK_READ_OPS:
        case PerformanceMetricsTypeEnum.DISK_WRITE_OPS:
          return 'operations'
        default:
          return 'n/a'
      }
    }

    const metricService = {
      aggregateHourlyDataToDaily: (dataHourly) => {
        const res = {}

        // Counter to track total count of cloudId-type -> To calculate AVG
        const counter: {
          [key: string]: number
        } = {}

        for (const i of dataHourly) {
          const date = moment(i.datetime)
          const datetimeUTC = moment.utc(date.startOf('day').toDate())
          const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${
            i.type
          }-${i.jobInfoId}`
          if (!(key in res)) {
            res[key] = {
              ...i,
              type: i.type as PerformanceMetricsTypeEnum,
              datetime: datetimeUTC.toDate(),
            }
            counter[key] = 1
          } else {
            if (i.maxValue) {
              res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
            }

            if (i.minValue) {
              res[key].minValue = Math.min(res[key].minValue, i.minValue)
            }

            if (i.avgValue) {
              // Revert to total avg Value -> add new avg value -> calculate avg with the new total
              res[key].avgValue =
                (res[key].avgValue * counter[key] + i.avgValue) /
                (counter[key] + 1)
            }

            if (i.totalValue) {
              res[key].totalValue += i.totalValue
            }

            counter[key] += 1
          }
        }
        return Object.values(res)
      },

      aggregateHourlyDataToWeekly: (dataHourly) => {
        const res = {}

        // Counter to track total count of cloudId-type -> To calculate AVG
        const counter: {
          [key: string]: number
        } = {}

        for (const i of dataHourly) {
          const date = moment(i.datetime).weekday(1)
          const datetimeUTC = moment.utc(date.startOf('day').toDate())
          const key = `${datetimeUTC.format(DATE_FORMAT.DATE)}-${i.cloudId}-${
            i.type
          }-${i.jobInfoId}`
          if (!(key in res)) {
            res[key] = {
              ...i,
              type: i.type as PerformanceMetricsTypeEnum,
              datetime: datetimeUTC.toDate(),
            }
            counter[key] = 1
          } else {
            if (i.maxValue) {
              res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
            }

            if (i.minValue) {
              res[key].minValue = Math.min(res[key].minValue, i.minValue)
            }

            if (i.avgValue) {
              // Revert to total avg Value -> add new avg value -> calculate avg with the new total
              res[key].avgValue =
                (res[key].avgValue * counter[key] + i.avgValue) /
                (counter[key] + 1)
            }

            if (i.totalValue) {
              res[key].totalValue += i.totalValue
            }

            counter[key] += 1
          }
        }
        return Object.values(res)
      },

      aggregateHourlyDataToMonthly: (dataHourly) => {
        const res = {}

        // Counter to track total count of cloudId-type -> To calculate AVG
        const counter: {
          [key: string]: number
        } = {}

        for (const i of dataHourly) {
          const date = moment(i.datetime).startOf('month')
          const datetimeUTC = moment.utc(date.startOf('day').toDate())
          const key = `${datetimeUTC.format(DATE_FORMAT.YM)}-${i.cloudId}-${
            i.type
          }-${i.jobInfoId}`
          if (!(key in res)) {
            res[key] = {
              ...i,
              type: i.type as PerformanceMetricsTypeEnum,
              datetime: datetimeUTC.toDate(),
            }
            counter[key] = 1
          } else {
            if (i.maxValue) {
              res[key].maxValue = Math.max(res[key].maxValue, i.maxValue)
            }

            if (i.minValue) {
              res[key].minValue = Math.min(res[key].minValue, i.minValue)
            }

            if (i.avgValue) {
              // Revert to total avg Value -> add new avg value -> calculate avg with the new total
              res[key].avgValue =
                (res[key].avgValue * counter[key] + i.avgValue) /
                (counter[key] + 1)
            }

            if (i.totalValue) {
              res[key].totalValue += i.totalValue
            }

            counter[key] += 1
          }
        }
        return Object.values(res)
      },
    }

    const aggregateMetric = async (dataHourly) => {
      const dataAggregatedDaily: any[] =
        metricService.aggregateHourlyDataToDaily(dataHourly)

      await _this.prisma.resourceMetricsDaily.createMany({
        data: dataAggregatedDaily,
        skipDuplicates: true,
      })

      const dataAggregatedWeekly: any[] =
        metricService.aggregateHourlyDataToWeekly(dataHourly)
      await _this.prisma.resourceMetricsWeekly.createMany({
        data: dataAggregatedWeekly,
        skipDuplicates: true,
      })

      const dataAggregatedMonthly: any[] =
        metricService.aggregateHourlyDataToMonthly(dataHourly)
      await _this.prisma.resourceMetricsMonthly.createMany({
        data: dataAggregatedMonthly,
        skipDuplicates: true,
      })
    }

    const metricResource = async (integration, resourceType) => {
      const resourceTypeData = await _this.prisma.resourceType.findMany()
      const mapResourceTypeName = {}
      resourceTypeData.forEach((item) => {
        mapResourceTypeName[item.name] = item
      })

      const resourceData = await _this.prisma
        .withExtension()
        .resourceData.findMany({
          where: {
            jobInfo: {
              integrationId: integration.id,
              resourceType: {
                is: {
                  name: resourceType,
                },
              },
            },
          },
        })

      const jobs = await _this.prisma.jobInfo.findMany({
        where: {
          integrationId: integration.id,
          integration: IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          resourceType: {
            is: {
              categoryId: {
                equals: RESOURCE_CATEGORY_IDS.METRICS,
              },
            },
          },
        },
        include: {
          resourceType: true,
        },
      })
      const mapJobResourceTypeId = {}
      jobs.forEach((item) => {
        mapJobResourceTypeId[item.resourceTypeId] = item
      })

      let metricsType = []
      if (resourceType === ResourceTypeEnum.CE_INSTANCE) {
        metricsType = [
          'CPU_UTILIZATION',
          'MEMORY_USAGE',
          'NETWORK_IN',
          'NETWORK_OUT',
          'DISK_READ_OPS',
          'DISK_WRITE_OPS',
          'DISK_READ_BYTES',
          'DISK_WRITE_BYTES',
        ]
      } else if (resourceType === ResourceTypeEnum.CE_VOLUME) {
        metricsType = ['VOLUME_READ_BYTES', 'VOLUME_WRITE_BYTES']
      } else if (resourceType === ResourceTypeEnum.CE_LOAD_BALANCER) {
        metricsType = [
          'LOAD_BALANCER_PUBLIC_TRAFFIC_IN',
          'LOAD_BALANCER_PUBLIC_TRAFFIC_OUT',
        ]
      }
      if (resourceData.length) {
        const metricHourly = 1 * 24
        for (let i = 0; i < resourceData.length; i++) {
          const dataInsert = []
          const resource = resourceData[i]
          // hourly metrics
          for (let j = 0; j < metricHourly; j++) {
            const date = moment()
              .utc()
              .set('hour', 23)
              .set('minute', 59)
              .set('second', 0)
              .set('millisecond', 0)
              .add(1, 'days')
              .subtract(j, 'hours')
            for (let k = 0; k < metricsType.length; k++) {
              const type = metricsType[k]
              const jobId =
                mapJobResourceTypeId[mapResourceTypeName[METRIC_TYPE[type]].id]
                  .id
              const option = {
                cloudId: resource.cloudId,
                jobInfoId: jobId,
                type,
                datetime: moment(date).utc().toDate(),
                regionId: resource.regionId,
                avgValue: getAvgValue(type),
                minValue: getMinValue(type),
                maxValue: getMaxValue(type),
                unit: getUnit(type),
              }
              dataInsert.push(option)
            }
          }

          await aggregateMetric(dataInsert)
          await _this.prisma.resourceMetricsHourly.createMany({
            data: dataInsert,
            skipDuplicates: true,
          })
          this.logger.log(`Metrics for ${resource.cloudId}`)
        }
        this.logger.log(`Daily metrics for ${integration.provider}`)
      }
    }

    const costMonthlyService = {
      syncToDb: async (orgId, jobInfoId, costData) => {
        const latestMonthlyCost = await _this.prisma.costMonthly.findFirst({
          where: {
            jobInfoId,
          },
          orderBy: {
            date: 'desc',
          },
        })
        const latestDate = latestMonthlyCost?.date
        if (latestDate) {
          await _this.prisma.costMonthly.deleteMany({
            where: {
              date: latestDate,
              jobInfoId,
            },
          })
        }

        await _this.prisma.costMonthly.createMany({
          data: costData,
          skipDuplicates: true,
        })
      },

      syncToDbByIntegration: async (orgId, jobInfoId, costData) => {
        const data: any[] = await costMonthlyService.mapCostByIntegration(
          orgId,
          jobInfoId,
          'date',
          costData,
        )
        const latestMonthlyCost =
          await _this.prisma.costMonthlyByIntegration.findFirst({
            where: {
              jobInfoId,
            },
            orderBy: {
              date: 'desc',
            },
          })

        const latestDate = latestMonthlyCost?.date
        if (latestDate) {
          await _this.prisma.costMonthlyByIntegration.deleteMany({
            where: {
              date: latestMonthlyCost.date,
              jobInfoId,
            },
          })
        }
        await _this.prisma.costMonthlyByIntegration.createMany({
          data,
          skipDuplicates: true,
        })
      },

      mapCostByIntegration: async (orgId, jobInfoId, groupByKey, costData) => {
        const results: any = []
        const ids = costData.map((item) => item.cloudId.toLowerCase())
        const dataIntegration = await _this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              cloudId: {
                in: ids,
                mode: 'insensitive',
              },
              jobInfo: {
                integration: {
                  isDeleted: false,
                  isConnected: true,
                  orgId,
                },
              },
            },
            select: {
              cloudId: true,
              jobInfo: {
                select: {
                  integration: {
                    select: {
                      id: true,
                      name: true,
                      provider: true,
                    },
                  },
                },
              },
            },
          })
        const dataIntegrationFormatted = dataIntegration.reduce(
          (ac, a) => ({
            ...ac,
            [a.cloudId.toLowerCase()]: {
              id: a.jobInfo?.integration?.id,
              name: a.jobInfo?.integration?.name,
              provider: a.jobInfo?.integration?.provider,
            },
          }),
          {},
        )

        for (const i of costData) {
          const integration = dataIntegrationFormatted[i.cloudId.toLowerCase()]
          if (!integration) continue
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { cloudId, ...tmp } = i
          const integrationKey = `${integration.id}-${i[groupByKey]}`
          if (!(integrationKey in results)) {
            results[integrationKey] = {
              ...tmp,
              integrationId: integration.id,
              integrationName: integration.name,
              provider: integration.provider,
            }
          } else {
            results[integrationKey].amount += i.amount
            results[integrationKey].amountInUsd += i.amountInUsd
          }
        }

        return Object.values(results)
      },

      syncToDbByDept: async (orgId, jobInfoId, costData) => {
        // FIXME: Department field should be ID
        const data: any[] = await costMonthlyService.mapCostByDept(
          orgId,
          jobInfoId,
          'date',
          costData,
        )

        const latestMonthlyCost =
          await _this.prisma.costMonthlyByDepartment.findFirst({
            where: {
              jobInfoId,
            },
            orderBy: {
              date: 'desc',
            },
          })

        const latestDate = latestMonthlyCost?.date

        if (latestDate) {
          await _this.prisma.costMonthlyByDepartment.deleteMany({
            where: {
              date: latestMonthlyCost.date,
              jobInfoId,
            },
          })
        }

        await _this.prisma.costMonthlyByDepartment.createMany({
          data,
          skipDuplicates: true,
        })
      },

      mapCostByDept: async (orgId, jobInfoId, groupByKey, costData) => {
        const results: any = []
        const ids = costData.map((item) => item.cloudId.toLowerCase())
        const dataDept = await _this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              cloudId: {
                in: ids,
                mode: 'insensitive',
              },
              tagMapping: {
                some: {
                  tag: {
                    is: {
                      type: {
                        equals: 'SERVICE_CATEGORY',
                      },
                    },
                  },
                },
              },
              jobInfo: {
                integration: {
                  isDeleted: false,
                  isConnected: true,
                  orgId,
                },
              },
            },
            select: {
              cloudId: true,
              tagMapping: {
                select: {
                  tag: true,
                },
              },
            },
          })

        return []

        // const dataDeptByTag = await CloudTagUtils.transformResourceDataByDepartment(
        //   orgId,
        //   dataDept,
        // )

        // const dataDeptFormatted = dataDeptByTag.reduce((ac, a) => {
        //   return {
        //     ...ac,
        //     [`${a.cloudId.toLowerCase()}-${a.departmentName}`]: a.departmentName,
        //   }
        // }, {})

        // const deptNames = []
        // for (const dataTag of dataDeptByTag) {
        //   if (deptNames.indexOf(dataTag.departmentName) < 0) {
        //     deptNames.push(dataTag.departmentName)
        //   }
        // }

        // for (const departmentName of deptNames) {
        //   for (const i of costData) {
        //     //dataDeptFormatted[item.cloudId]
        //     if (!dataDeptFormatted[`${i.cloudId}-${departmentName}`]) continue
        //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
        //     const { cloudId, ...tmp } = i
        //     const departmentKey = `${departmentName}-${i[groupByKey]}`
        //     if (!(departmentKey in results)) {
        //       results[departmentKey] = {
        //         ...tmp,
        //         department: departmentName,
        //       }
        //     } else {
        //       results[departmentKey].amount += i.amount
        //       results[departmentKey].amountInUsd += i.amountInUsd
        //     }
        //   }
        // }

        // return Object.values(results)
      },

      syncToDbByRegion: async (orgId, jobInfoId, costData) => {
        const data: any[] = await costMonthlyService.mapCostByRegion(
          orgId,
          jobInfoId,
          'date',
          costData,
        )

        // TODO: Sort or find max
        const latestMonthlyCost =
          await _this.prisma.costMonthlyByRegion.findFirst({
            where: {
              jobInfoId,
            },
            orderBy: {
              date: 'desc',
            },
          })

        const latestDate = latestMonthlyCost?.date
        if (latestDate) {
          await _this.prisma.costMonthlyByRegion.deleteMany({
            where: {
              date: latestMonthlyCost.date,
              jobInfoId,
            },
          })
        }
        await _this.prisma.costMonthlyByRegion.createMany({
          data,
          skipDuplicates: true,
        })
      },

      mapCostByRegion: async (orgId, jobInfoId, groupByKey, costData) => {
        const results: any = []
        const ids = costData.map((item) => item.cloudId.toLowerCase())
        const dataRegion = await _this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              cloudId: {
                in: ids,
                mode: 'insensitive',
              },
              jobInfo: {
                integration: {
                  isDeleted: false,
                  isConnected: true,
                  orgId,
                },
              },
            },
            select: {
              cloudId: true,
              region: {
                select: {
                  name: true,
                },
              },
            },
          })
        const dataRegionFormatted = dataRegion.reduce(
          (ac, a) => ({ ...ac, [a.cloudId.toLowerCase()]: a.region?.name }),
          {},
        )

        for (const i of costData) {
          const region = dataRegionFormatted[i.cloudId.toLowerCase()]
          if (!region) continue
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { cloudId, ...tmp } = i
          const regionKey = `${region}-${i[groupByKey]}`
          if (!(regionKey in results)) {
            results[regionKey] = {
              ...tmp,
              regionName: region,
            }
          } else {
            results[regionKey].amount += i.amount
            results[regionKey].amountInUsd += i.amountInUsd
          }
        }
        return Object.values(results)
      },

      syncToDbByZone: async (orgId, jobInfoId, costData) => {
        const data: any[] = await costMonthlyService.mapCostByZone(
          orgId,
          jobInfoId,
          'date',
          costData,
        )
        const latestMonthlyCost =
          await _this.prisma.costMonthlyByZone.findFirst({
            where: {
              jobInfoId,
            },
            orderBy: {
              date: 'desc',
            },
          })

        const latestDate = latestMonthlyCost?.date
        if (latestDate) {
          await _this.prisma.costMonthlyByZone.deleteMany({
            where: {
              date: latestMonthlyCost.date,
              jobInfoId,
            },
          })
        }
        await _this.prisma.costMonthlyByZone.createMany({
          data,
          skipDuplicates: true,
        })
      },

      mapCostByZone: async (orgId, jobInfoId, groupByKey, costData) => {
        const results: any = []
        const ids = costData.map((item) => item.cloudId.toLowerCase())
        const dataZone = await _this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              cloudId: {
                in: ids,
                mode: 'insensitive',
              },
              jobInfo: {
                integration: {
                  isDeleted: false,
                  isConnected: true,
                  orgId,
                },
              },
            },
            select: {
              cloudId: true,
              zoneId: true,
            },
          })
        const dataZoneFormatted = dataZone.reduce(
          (result, current) => ({
            ...result,
            [current.cloudId.toLowerCase()]: current.zoneId,
          }),
          {},
        )
        for (const i of costData) {
          const zoneId = dataZoneFormatted[i.cloudId.toLowerCase()]
          if (!zoneId) continue
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { cloudId, ...rest } = i
          const key = `${zoneId}-${i['date']}`
          if (!(key in results)) {
            results[key] = {
              ...rest,
              zoneId,
            }
          } else {
            results[key].amount += i.amount
            results[key].amountInUsd += i.amountInUsd
          }
        }
        return Object.values(results)
      },

      syncToDbByResourceType: async (orgId, jobInfoId, costData) => {
        const data: any[] = await costMonthlyService.mapCostByResourceType(
          orgId,
          jobInfoId,
          'date',
          costData,
        )

        const latestMonthlyCost =
          await _this.prisma.costMonthlyByResourceType.findFirst({
            where: {
              jobInfoId,
            },
            orderBy: {
              date: 'desc',
            },
          })

        const latestDate = latestMonthlyCost?.date

        if (latestDate) {
          await _this.prisma.costMonthlyByResourceType.deleteMany({
            where: {
              date: latestMonthlyCost.date,
              jobInfoId,
            },
          })
        }
        await _this.prisma.costMonthlyByResourceType.createMany({
          data,
          skipDuplicates: true,
        })
      },

      mapCostByResourceType: async (orgId, jobInfoId, groupByKey, costData) => {
        const results: any = []
        const ids = costData.map((item) => item.cloudId.toLowerCase())
        const dataResourceType = await _this.prisma
          .withExtension()
          .resourceData.findMany({
            where: {
              cloudId: {
                in: ids,
                mode: 'insensitive',
              },
              jobInfo: {
                integration: {
                  isDeleted: false,
                  isConnected: true,
                  orgId,
                },
              },
            },
            select: {
              cloudId: true,
              jobInfo: {
                select: {
                  resourceType: {
                    select: {
                      name: true,
                      label: true,
                    },
                  },
                },
              },
            },
          })

        const formattedData = dataResourceType.reduce(
          (previous, current) => ({
            ...previous,
            [current.cloudId.toLowerCase()]: {
              name: current.jobInfo.resourceType?.name,
              label: current.jobInfo.resourceType?.label,
            },
          }),
          {},
        )

        // Map cost data with resource type
        for (const i of costData) {
          const resourceTypeName = formattedData[i.cloudId.toLowerCase()]
          if (!resourceTypeName) continue
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { cloudId, ...tmp } = i
          const resourceTypeKey = `${resourceTypeName.name}-${i['date']}`
          if (!(resourceTypeKey in results)) {
            results[resourceTypeKey] = {
              ...tmp,
              resourceTypeName: resourceTypeName.label,
            }
          } else {
            results[resourceTypeKey].amount += i.amount
            results[resourceTypeKey].amountInUsd += i.amountInUsd
          }
        }

        return Object.values(results)
      },
    }

    const costWeeklyService = {
      syncToDb: async (orgId, jobInfoId, costData) => {
        const latestWeeklyCost = await _this.prisma.costWeekly.findFirst({
          where: {
            jobInfoId,
          },
          orderBy: {
            startDate: 'desc',
          },
        })

        const latestDate = latestWeeklyCost?.startDate
        if (latestDate) {
          await _this.prisma.costWeekly.deleteMany({
            where: {
              startDate: latestWeeklyCost.startDate,
              jobInfoId,
            },
          })
        }

        await _this.prisma.costWeekly.createMany({
          data: costData,
          skipDuplicates: true,
        })
      },
    }

    const transformDailyToMonthlyCost = (costDailyData, jobInfoId) => {
      const map = {}
      for (const costDailyRecord of costDailyData) {
        const year = costDailyRecord.startDate.getFullYear()
        const month = costDailyRecord.startDate.getMonth()
        const key = `${jobInfoId}-${costDailyRecord.cloudId}-${year}-${month}`
        if (!(key in map)) {
          map[key] = {
            date: new Date(Date.UTC(year, month, 1)),
            amount: costDailyRecord.amount,
            amountInUsd: costDailyRecord.amountInUsd,
            currencyUnit: costDailyRecord.currencyUnit,
            jobInfoId,
            cloudId: costDailyRecord.cloudId,
          }
        } else {
          map[key].amount += costDailyRecord.amount
          map[key].amountInUsd += costDailyRecord.amountInUsd
        }
      }
      return Object.values(map)
    }

    const transformDailyToWeeklyCost = (costDailyData, jobInfoId) => {
      const map = {}
      for (const costDailyRecord of costDailyData) {
        const week = moment(costDailyRecord.startDate).isoWeek()
        const startDate = moment(costDailyRecord.startDate).startOf('isoWeek')
        const endDate = moment(costDailyRecord.startDate).endOf('isoWeek')
        const year = moment(startDate).year()
        const key = `${jobInfoId}-${costDailyRecord.cloudId}-${week}-${year}`
        if (!(key in map)) {
          map[key] = {
            startDate: startDate.toDate(),
            endDate: endDate.toDate(),
            amount: costDailyRecord.amount,
            amountInUsd: costDailyRecord.amountInUsd,
            currencyUnit: costDailyRecord.currencyUnit,
            jobInfoId,
            cloudId: costDailyRecord.cloudId,
            weekOfYear: week,
            year: year,
          }
        }
      }
      return Object.values(map)
    }

    const aggregateCost = async (integration) => {
      const costJobInfos = await _this.prisma.jobInfo.findMany({
        where: {
          integrationId: integration.id,
          integration: {
            ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          },
          resourceType: {
            is: {
              categoryId: {
                equals: RESOURCE_CATEGORY_IDS.COST,
              },
            },
          },
        },
        include: {
          resourceType: true,
          integration: true,
        },
      })

      if (!costJobInfos.length) {
        return
      }

      const dailyJobInfo = costJobInfos.find(
        (job) => job.resourceType.name === ResourceTypeEnum.COST_DAILY,
      )
      const monthlyJobInfo = costJobInfos.find(
        (job) => job.resourceType.name === ResourceTypeEnum.COST_MONTHLY,
      )
      const weeklyJobInfo = costJobInfos.find(
        (job) => job.resourceType.name === ResourceTypeEnum.COST_WEEKLY,
      )

      const dailyData = await _this.prisma.costDaily.findMany({
        where: {
          jobInfoId: dailyJobInfo.id,
        },
      })

      // Transform
      const monthlyData = transformDailyToMonthlyCost(
        dailyData,
        monthlyJobInfo.id,
      )

      const weeklyData = transformDailyToWeeklyCost(dailyData, weeklyJobInfo.id)

      costMonthlyService
        .syncToDb(orgId, monthlyJobInfo.id, monthlyData)
        .then(() => {
          this.logger.debug(
            `Successfully sync to monthly cost: Count: ${monthlyData.length}`,
          )
        })
        .catch((e) => {
          this.logger.error(`Sync cost monthly to DB Error: ${e}`)
        })

      costMonthlyService
        .syncToDbByIntegration(orgId, monthlyJobInfo.id, monthlyData)
        .then(() => {
          this.logger.debug(
            `Successfully sync to monthly cost By Integration: Count: ${monthlyData.length}`,
          )
        })
        .catch((e) => {
          this.logger.error(`Sync to DB By Integration Error: ${e}`)
        })

      costMonthlyService
        .syncToDbByRegion(orgId, monthlyJobInfo.id, monthlyData)
        .then(() => {
          this.logger.debug(
            `Successfully sync to monthly cost By Region: Count: ${monthlyData.length}`,
          )
        })
        .catch((e) => {
          this.logger.error(`Sync to DB By Region Error: ${e}`)
        })

      costMonthlyService
        .syncToDbByZone(orgId, monthlyJobInfo.id, monthlyData)
        .then(() => {
          this.logger.debug(
            `Successfully sync to monthly cost by zone: Count: ${monthlyData.length}`,
          )
        })
        .catch((e) => {
          this.logger.error(`Sync to DB by zone Error: ${e}`)
        })

      costMonthlyService
        .syncToDbByResourceType(orgId, monthlyJobInfo.id, monthlyData)
        .then(() => {
          this.logger.debug(
            `Successfully sync to monthly cost by resource type: Count: ${monthlyData.length}`,
          )
        })
        .catch((e) => {
          this.logger.error(`Sync to DB by resource type Error: ${e}`)
        })

      costWeeklyService
        .syncToDb(orgId, weeklyJobInfo.id, weeklyData)
        .then(() => {
          this.logger.debug(
            `Successfully sync to weekly cost: Count: ${weeklyData.length}`,
          )
        })
        .catch((e) => {
          this.logger.error(e)
        })
    }

    const synCostBilling = async (integration) => {
      const jobInfo = await this.prisma.jobInfo.findFirst({
        where: {
          resourceType: {
            name: CostTypesEnum.COST_BILLING,
          },
          integration: {
            id: integration.id,
          },
        },
      })
      if (jobInfo) {
        const last7Days = moment(new Date()).subtract(7, 'days').toDate()
        const jobId = jobInfo.id
        const aggregateCost = await this.prisma.costDaily.groupBy({
          by: ['startDate'],
          _sum: {
            amountInUsd: true,
            amount: true,
          },
          where: {
            jobInfo: {
              integration: {
                id: integration.id,
              },
            },
            startDate: {
              gte: last7Days,
            },
          },
        })

        const data = aggregateCost.map(
          (item): Prisma.CostBillingCreateManyInput => {
            const billingCycle = moment(item.startDate).format(DATE_FORMAT.YM)
            const costBilling = {
              jobInfoId: jobId,
              date: item.startDate,
              amount: item._sum.amount,
              amountInUsd: item._sum.amountInUsd,
              currencyUnit: CurrencyUnit.USD,
              billingCycle: billingCycle,
            }

            return costBilling
          },
        )

        await this.prisma.costBilling.createMany({
          data,
          skipDuplicates: true,
        })
      }
    }

    const createNewAssetDaily = async (integration) => {
      // TODO: wating Giri confirm create 2% asset every day or not
      const count = _.random(1, 2, false)
      const countAssets = await _this.prisma.resourceData.findMany({
        where: {
          jobInfo: {
            integrationId: integration.id,
          },
        },
      })
      for (let i = 0; i < count; i++) {
        const randomAsset = _.random(1, countAssets.length, false)
        const asset = countAssets[randomAsset]
        const cloudId = `${asset.cloudId.split('-')[0]}-${randomBytes(
          12,
        ).toString('hex')}`
        const newAsset: any = {
          cloudId: cloudId,
          name: cloudId,
          jobInfoId: asset.jobInfoId,
          variant: asset.variant,
          resourceState: asset.resourceState,
          regionId: asset.regionId,
          zoneId: asset.zoneId,
          resourceCreatedTime: moment().utc().toDate(),
        }
        await _this.prisma.resourceData.create({ data: newAsset })
      }
    }

    const integrations = await _this.prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        userId: userId,
        isDeleted: false,
        credentials: {
          equals: Prisma.AnyNull,
        },
      },
    })

    this.logger.debug('dailyDemoData_userId', userId)
    this.logger.debug('dailyDemoData_orgId', orgId)
    this.logger.log(integrations)
    if (integrations.length) {
      for (let i = 0; i < integrations.length; i++) {
        const integration = integrations[i]
        this.logger.log(integration)
        await createNewAssetDaily(integration)
        await dailyMetric(integration)
        await dailyCost(integration)
        await dailyContainerCost(integration)
        await aggregateCost(integration)
        await synCostBilling(integration)
      }

      await _this.statisticService
        .syncByOrgId(
          moment.utc(moment().startOf('day')),
          moment.utc(moment().endOf('day')),
          orgId,
        )
        .catch((e) => {
          _this.logger.warn(orgId, e)
        })

      // calculate the average, UCL, LCL for daily cost of tenant
      await _this.costDailyService.calculateAverageCostByIntegrationWithARange(
        moment().subtract(1, 'day').toDate(),
        moment().toDate(),
        undefined,
        orgId,
      )
    } else {
      throw new Error('Dont exist integration accounts in DEMO tenant')
    }
  }
}
