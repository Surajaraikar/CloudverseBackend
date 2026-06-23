import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { CloudProvider, Integration, IntegrationStatus } from '@prisma/client'
import { AzureCredentialsInterface } from '../../../common/interfaces/azure'
import { ErrorMessage } from '../../../common/constants/error-message.constant'
import { DoCredentialsInterface } from '../../../common/interfaces/do'
import { PrismaService } from '../../prisma/prisma.service'
import { AwsUtils, IntegrationUtils, TokenUtil } from '../../../utils'
import ErrorMessageUtils from '../../../utils/error-message.utils'
import { UpdateIntegrationDto } from '../../integrations/dto/update-integration.dto'
import { CloudAuthAwsService } from '../aws/aws.service'
import { AwsCallbackDto } from '../aws/dto/aws-calllback.dto'
import { CloudAuthAzureService } from '../azure/azure.service'
import { AzureCallbackDto } from '../azure/dto/azure-callback.dto'
import { CloudAuthDoService } from '../do/do.service'
import { DOCallbackDto } from '../do/dto/callback.dto'
import { CloudAuthGcpService } from '../gcp/gcp.service'
import { AuditLogService } from '../../audit-log/audit-log.service'
import { CloudAuthHuaweiService } from '../huawei/huawei.service'
import { CloudAuthAlcService } from '../alc/alc.service'
import { CloudAuthTencentService } from '@modules/cloud-auth/tencent/tencent.service'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'
import { FilterTypeEnum } from '../../../common/enums/filter-types.enum'
import { DataFilterService } from '../../data-filter/data-filter.service'
import { SharedService } from '@modules/shared/shared.service'
import { CloudAuthDataBricksService } from '../databricks/databricks.service'
import { CloudAuthOracleService } from '../oci/oracle.service'
import { CloudAuthDatadogService } from '../datadog/datadog.service'

@Injectable()
export class CallbackService {
  constructor(
    protected readonly prisma: PrismaService,
    protected readonly cloudAuthAwsService: CloudAuthAwsService,
    protected readonly cloudAuthDoService: CloudAuthDoService,
    protected readonly cloudAuthGcpService: CloudAuthGcpService,
    protected readonly cloudAuthAzureService: CloudAuthAzureService,
    protected readonly cloudAuthHuaweiService: CloudAuthHuaweiService,
    protected readonly cloudAuthTencentService: CloudAuthTencentService,
    protected readonly cloudAuthAlcService: CloudAuthAlcService,
    protected readonly cloudAuthDatabricksService: CloudAuthDataBricksService,
    protected readonly cloudAuthOracleService: CloudAuthOracleService,
    protected readonly cloudAuthDatadogService: CloudAuthDatadogService,
    protected readonly auditLogService: AuditLogService,
    protected readonly securityService: SecurityService,
    protected readonly dataFilterService: DataFilterService,
    protected readonly sharedService: SharedService,
  ) {}

  private readonly SERVICE_NAME = CallbackService.name
  private readonly logger = new Logger(this.SERVICE_NAME)

  extractIntegrationFromToken(
    callbackToken: string,
  ): Pick<Integration, 'id' | 'orgId'> {
    return TokenUtil.decodeTokenJwt(
      callbackToken,
      process.env.JWT_SECRET,
    ) as Integration
  }

  async awsCallback(dto: AwsCallbackDto): Promise<Integration> {
    const { id, name, variant } = dto
    const { roleArn } = variant

    let integration: Integration
    try {
      integration = await this.prisma.integration.findUnique({ where: { id } })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    if (!integration)
      throw new BadRequestException(
        `aws Callback ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )

    const { orgId, userId, status, provider } = integration

    if (
      status !== IntegrationStatus.INITIALIZING &&
      status !== IntegrationStatus.UNCONFIRMED
    )
      return integration

    // Get Cloud identity
    const cloudIdentity = AwsUtils.parseArnToCloudIdentity(roleArn)

    this.logger.debug(`cloudIdentity -->> ${cloudIdentity}`)

    const isExisted = await this.isCloudIdentityExists(
      orgId,
      cloudIdentity,
      provider,
      id,
    )

    this.logger.debug(`isExisted -->> ${isExisted}`)

    if (isExisted) {
      const tmpI = await this.prisma.integration.findFirst({
        where: { cloudIdentity, provider, orgId, isDeleted: false },
      })

      this.logger.debug(`Existing Integration -->> ${tmpI}`)

      await this.prisma.integration.update({
        where: { id },
        data: {
          status: IntegrationStatus.ERROR,
          message: `This cloud account is already integrated with ${tmpI.name}`,
        },
      })

      throw new BadRequestException(
        ErrorMessageUtils.getExistedIntegrationErrorMessage(provider),
      )
    }

    this.logger.debug('Check Integration already exists -->> PASSED')

    return await this.updateIntegration(orgId, userId, id, {
      name,
      cloudIdentity,
      variant,
    })
  }

  async doCallback(dto: DOCallbackDto) {
    const { callbackToken } = dto
    const integrationInfo = TokenUtil.decodeTokenJwt(
      callbackToken,
      process.env.JWT_SECRET,
    ) as Integration

    const { id, orgId } = integrationInfo

    //Get access token
    const credentials =
      (await this.cloudAuthDoService.getCredentialFromDoByCode(
        dto,
      )) as unknown as DoCredentialsInterface

    //check cloud indentity exists
    const accountInfo = await this.cloudAuthDoService.getUserDoInfo(
      credentials.accessToken,
    )
    const teamInfo = accountInfo.team as any
    const isExistIdentity = await this.isCloudIdentityExists(
      orgId,
      teamInfo.uuid,
      CloudProvider.DO,
    )

    if (isExistIdentity) {
      const { name } = await this.prisma.integration.findFirst({
        where: {
          cloudIdentity: teamInfo.uuid,
          provider: CloudProvider.DO,
          orgId,
          isDeleted: false,
        },
      })

      await this.prisma.integration.update({
        where: { id },
        data: {
          message: `This cloud account is already integrated with ${name}`,
        },
      })

      throw new BadRequestException(ErrorMessage.INTEGRATION_ALREADY_EXISTS)
    }

    let integration

    try {
      integration = await this.prisma.integration.findUnique({
        where: { id },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    //Update integration to database
    const credentialsUpdate = credentials as unknown as object
    try {
      integration = await this.prisma.integration.update({
        where: {
          id,
        },
        data: {
          credentials: credentialsUpdate,
          cloudIdentity: teamInfo.uuid,
          variant: accountInfo as object,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    this.sharedService.clearIntegrationsCache(orgId)
    return integration
  }

  async azureCallback(dto: AzureCallbackDto) {
    const { callbackToken } = dto
    const { id, orgId } = TokenUtil.decodeTokenJwt(
      callbackToken,
      process.env.JWT_SECRET,
    ) as Integration

    //Get access token
    //TODO: check tenantId in decode token equals tenantId in credentials
    await this.cloudAuthAzureService.getCredentialByCode(dto)

    let integration = {} as Integration

    // Find integration
    try {
      integration = await this.prisma.integration.findUnique({
        where: { id },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    const { credentials, provider } = integration
    const encrpytedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const { subscriptionId } =
      encrpytedCredentials as unknown as AzureCredentialsInterface

    // check cloud indentity exists
    const isExistIdentity = await this.isCloudIdentityExists(
      orgId,
      subscriptionId,
      provider,
    )

    if (isExistIdentity) {
      const { name } = await this.prisma.integration.findFirst({
        where: {
          cloudIdentity: subscriptionId,
          provider,
          orgId,
          isDeleted: false,
          id: { not: id },
        },
      })
      await this.prisma.integration.update({
        where: { id },
        data: {
          message: `This cloud account is already integrated with ${name}`,
        },
      })
      throw new BadRequestException(
        ErrorMessageUtils.getExistedIntegrationErrorMessage(provider),
      )
    }

    //Update integration to database
    try {
      integration = await this.prisma.integration.update({
        where: {
          id,
        },
        data: {
          cloudIdentity: subscriptionId,
        },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    this.sharedService.clearIntegrationsCache(orgId)
    return integration
  }

  async isCloudIdentityExists(
    orgId: number,
    cloudIdentity: string,
    provider: CloudProvider,
    integrationId?: number,
  ): Promise<boolean> {
    try {
      const integration = await this.prisma.integration.findFirst({
        where: {
          cloudIdentity,
          provider,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
          id: integrationId ? { not: integrationId } : undefined,
        },
      })

      return !!integration
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }

  async findOneIntegration(orgId: number, id: number): Promise<Integration> {
    let integration: Integration
    try {
      integration = await this.prisma.integration.findFirst({
        where: { id, orgId, isDeleted: false },
      })
    } catch (e) {
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }

    if (!integration)
      throw new BadRequestException(
        `Callback find One Integration ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )

    return integration
  }

  async updateIntegration(
    orgId: number,
    userId: number,
    id: number,
    dto: UpdateIntegrationDto,
  ): Promise<Integration> {
    const logPrefix = '[updateIntegration]'

    try {
      const { provider } = await this.findOneIntegration(orgId, id)
      this.logger.log(
        `${logPrefix} Updating integrationId=${id} for orgId=${orgId} by userId=${userId}`,
      )

      const updatedIntegration = await this.prisma.integration.update({
        where: { id },
        data: {
          // Only include fields that are compatible with Prisma IntegrationUpdateInput
          // ...(dto.name && { name: dto.name }),
          ...(dto.isConnected && { isConnected: dto.isConnected }),
          ...(dto.status && { status: dto.status }),
          ...(dto.message && { message: dto.message }),
          ...(dto.cloudIdentity && { cloudIdentity: dto.cloudIdentity }),
          ...(dto.variant && { variant: dto.variant }),
          ...(dto.credentials && { credentials: dto.credentials }),
          provider,
          updatedBy: userId,
        },
      })

      try {
        await this.dataFilterService.renewFilterCache(orgId, [
          FilterTypeEnum.INTEGRATION_ID,
          FilterTypeEnum.INTEGRATION_STATUS,
        ])
        this.logger.log(`${logPrefix} Renewed filter cache for orgId=${orgId}`)
      } catch (cacheError) {
        this.logger.warn(
          `${logPrefix} Failed to renew filter cache for orgId=${orgId}: ${cacheError.message}`,
          cacheError.stack,
        )
      }

      this.sharedService.clearIntegrationsCache(orgId).catch((e) => {
        this.logger.error(
          `${logPrefix} Failed to clear integrations cache for orgId=${orgId}: ${e.message}`,
          e.stack,
        )
      })

      this.logger.log(
        `${logPrefix} Cleared integration cache for orgId=${orgId}`,
      )

      return updatedIntegration
    } catch (e) {
      this.logger.error(
        `${logPrefix} Failed to update integrationId=${id} for orgId=${orgId}: ${e.message}`,
        e.stack,
      )
      throw new InternalServerErrorException(
        e,
        ErrorMessage.DATABASE_QUERY_ERROR,
      )
    }
  }
}
