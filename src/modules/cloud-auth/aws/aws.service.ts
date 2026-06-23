import {
  AssumeRoleCommand,
  GetCallerIdentityCommand,
  STSClient,
} from '@aws-sdk/client-sts'
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration, IntegrationMethod } from '@prisma/client'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { AwsConfigsInterface } from '@common/interfaces/aws-configs.interface'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { AwsUtils, Convert, Time } from '@utils'
import { CreateAssumeRoleDto } from './dto/create-assume-role.dto'
import { AwsCredentialsDto } from '@common/dtos/aws-credentials.dto'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { GetInstancesDto } from '@modules/cloud-resources/ce/instances/aws/dto/get-instances.dto'
import { DescribeInstancesCommand, EC2Client } from '@aws-sdk/client-ec2'
import { GetCostDto } from '@modules/cloud-cost/cost-daily/aws/dto/get-cost.dto'
import {
  CostExplorerClient,
  GetCostAndUsageCommand,
  Granularity,
  GroupDefinitionType,
  Metric,
} from '@aws-sdk/client-cost-explorer'
import { CloudverseTagKeyEnum } from '@common/enums/cloudverse-tag-key.enum'
import moment from 'moment'
import {
  CloudWatchClient,
  ListMetricsCommand,
} from '@aws-sdk/client-cloudwatch'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { AwsMetricNameEnum } from '@modules/resource-metrics/base-metrics/aws-base-metrics.service'
import { DATE_FORMAT } from '@common/constants/time.constant'
import {
  DescribeOrganizationCommand,
  OrganizationsClient,
} from '@aws-sdk/client-organizations'
import { PrismaService } from '@modules/prisma/prisma.service'

@Injectable()
export class CloudAuthAwsService {
  private logger = new Logger(CloudAuthAwsService.name)

  constructor(
    private readonly securityService: SecurityService,
    private readonly prisma: PrismaService,
  ) {}

  /**
   *
   * @param integration
   */
  async getAwsCredentials(
    integration: Integration | Partial<Integration>,
  ): Promise<AwsCredentialsInterface> {
    const { credentials, integrationMethod, cloudIdentity, orgId, id, name } =
      integration
    const TIME_OUT_MINUTES = 40
    const logPrefix = `[getAwsCredentials] orgId=${orgId} integrationId=${id} name=${name}`

    this.logger.log(`${logPrefix} - Start retrieving AWS credentials`)

    let currentCredentials: AwsCredentialsInterface

    try {
      // Decrypt the main credentials
      currentCredentials = (await this.securityService.decrypt(
        credentials as CipherData,
      )) as unknown as AwsCredentialsInterface

      if (integrationMethod === IntegrationMethod.ADMIN_IDENTITY) {
        const remainingMinutes = Time.getRestTime(
          currentCredentials?.expiration,
          'm',
        )
        this.logger.log(
          `${logPrefix} - Remaining credential time: ${remainingMinutes} mins`,
        )

        if (remainingMinutes < TIME_OUT_MINUTES) {
          this.logger.log(
            `${logPrefix} - Credential will expire in < ${TIME_OUT_MINUTES} mins. Refreshing...`,
          )

          if (integration.variant) {
            const decryptedVariant = await this.securityService.decrypt(
              integration.variant as CipherData,
            )
            integration.variant = decryptedVariant
            this.logger.log(`${logPrefix} - Decrypted variant for assume role`)
          }

          currentCredentials = await this.createAssumeRole(integration)
          this.logger.log(`${logPrefix} - Successfully refreshed credentials`)
        }
      }

      const actualCloudIdentity = await this.getCallerIdentity(
        currentCredentials as unknown as CipherData,
      )

      if (actualCloudIdentity !== cloudIdentity) {
        this.logger.warn(
          `${logPrefix} - Cloud identity mismatch. Expected: ${cloudIdentity}, Got: ${actualCloudIdentity}`,
        )
        throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
      }

      this.logger.log(`${logPrefix} - Successfully validated cloud identity`)
      return currentCredentials
    } catch (error) {
      const message = `${logPrefix} - Failed to get AWS credentials. Method=${integrationMethod}. Error=${error?.message}`
      this.logger.error(message, error?.stack)
      throw new BadRequestException(
        `${ErrorMessage.INVALID_CREDENTIALS}. Details: ${message}`,
      )
    }
  }

  /**
   *
   * @param integration
   */
  private async createAssumeRole(
    integration: Integration | Partial<Integration>,
  ): Promise<AwsCredentialsInterface> {
    const { id, variant } = integration
    const { roleArn, handshakeId } = variant as unknown as AwsConfigsInterface

    const dto = new CreateAssumeRoleDto(
      roleArn,
      this.createRoleSessionName(id),
      handshakeId,
    )

    const client = new STSClient({ region: AwsRegionsEnum.VIRGINIA })
    const params = dto.toAwsParams()
    const command = new AssumeRoleCommand(params)

    try {
      const { Credentials } = await client.send(command)
      return Convert.pascalToCamelDataObject(Credentials)
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  /**
   *
   * @param id The integration ID
   * @returns roleSessionName with type is string
   */
  private createRoleSessionName(id: number): string {
    const timestamp = new Date().getTime()
    return `${id}-${timestamp}`
  }

  async getCallerIdentity(credentials: CipherData): Promise<string> {
    const logPrefix = '[getCallerIdentity]'

    this.logger.log(`${logPrefix} Decrypting AWS credentials`)
    let decryptedCredentials: AwsCredentialsDto

    try {
      decryptedCredentials = (await this.securityService.decrypt(
        credentials,
      )) as unknown as AwsCredentialsDto
      this.logger.log(`${logPrefix} Decryption successful`)
    } catch (err) {
      this.logger.error(
        `${logPrefix} Failed to decrypt AWS credentials`,
        err.stack,
      )
      throw new InternalServerErrorException(
        `${logPrefix} Credential decryption failed: ${err.message}`,
      )
    }

    const client = new STSClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials,
    })

    try {
      this.logger.log(`${logPrefix} Calling STS GetCallerIdentity`)
      const response = await client.send(new GetCallerIdentityCommand({}))
      this.logger.log(`${logPrefix} Retrieved AWS Account: ${response.Account}`)
      return response.Account
    } catch (err) {
      this.logger.error(
        `${logPrefix} Failed to get AWS caller identity`,
        err.stack,
      )
      throw new InternalServerErrorException(
        `${logPrefix} GetCallerIdentity failed: ${err.message}`,
      )
    }
  }

  async checkApiAvailability(
    integration: Integration,
    jobType?: string,
    credentials?: CipherData,
  ): Promise<boolean> {
    const logPrefix = '[checkApiAvailability]'
    const { id, provider } = integration
    credentials = credentials
      ? credentials
      : (integration.credentials as CipherData)

    this.logger.log(
      `${logPrefix} Checking API availability for integrationId=${id}, provider=${provider}, jobType=${jobType}`,
    )

    let decryptedCredentials: AwsCredentialsDto
    try {
      decryptedCredentials = (await this.securityService.decrypt(
        credentials as CipherData,
      )) as unknown as AwsCredentialsDto
      this.logger.log(
        `${logPrefix} Credentials decrypted successfully for integrationId=${id}`,
      )
    } catch (err) {
      this.logger.error(
        `${logPrefix} Failed to decrypt AWS credentials`,
        err.stack,
      )
      throw new BadRequestException(ErrorMessage.AWS_CREDENTIALS_FAILED)
    }
    try {
      switch (jobType) {
        case ScheduleJobType.DISCOVERY:
          this.logger.log(`${logPrefix} Executing DISCOVERY check...`)
          await this.getAwsCeInstance(decryptedCredentials)
          break

        case ScheduleJobType.PULL_COST:
          this.logger.log(`${logPrefix} Executing PULL_COST check...`)
          await this.getAwsBilling(integration, decryptedCredentials)
          break

        case ScheduleJobType.RECOMMENDATION:
          this.logger.log(
            `${logPrefix} Skipping RECOMMENDATION check (no API call)`,
          )
          break

        case ScheduleJobType.RESOURCE_METRICS:
          this.logger.log(`${logPrefix} Executing RESOURCE_METRICS check...`)
          await this.getListMetrics(decryptedCredentials)
          break

        default:
          this.logger.log(
            `${logPrefix} Executing FULL availability check (all endpoints)...`,
          )
          await this.getAwsCeInstance(decryptedCredentials)
          await this.getAwsBilling(integration, decryptedCredentials)
          await this.getListMetrics(decryptedCredentials)
          break
      }

      this.logger.log(
        `${logPrefix} API availability confirmed for integrationId=${id}`,
      )
      return true
    } catch (err) {
      this.logger.error(`${logPrefix} API availability check failed`, err.stack)
      throw new BadRequestException(
        `${ErrorMessage.AWS_API_UNAVAILABLE}: ${err.message}`,
      )
    }
  }

  async getAwsCeInstance(credentials: AwsCredentialsDto): Promise<boolean> {
    const logPrefix = '[getAwsCeInstance]'
    const region = AwsRegionsEnum.VIRGINIA
    this.logger.log(
      `${logPrefix} Initiating EC2 DescribeInstances in region=${region}`,
    )

    const dto = new GetInstancesDto()

    const client = new EC2Client({
      region,
      credentials,
    })

    const command = new DescribeInstancesCommand(dto.toAwsParams())

    try {
      const response = await client.send(command)
      this.logger.log(
        `${logPrefix} EC2 DescribeInstances succeeded. Instance count: ${
          response.Reservations?.length ?? 0
        }`,
      )
      return true
    } catch (e) {
      this.logger.error(
        `${logPrefix} Failed to call DescribeInstances in region=${region}`,
        e.stack,
      )
      throw new InternalServerErrorException(
        `[${logPrefix}] AWS EC2 DescribeInstances failed: ${e.message}`,
      )
    }
  }

  async getAwsBilling(
    integration: Integration,
    credentials: AwsCredentialsDto,
  ): Promise<boolean> {
    const curDate = new Date().getTime()
    const endDate = moment(curDate).format(DATE_FORMAT.DATE)
    const startDate = moment(curDate)
      .subtract(5, 'days')
      .format(DATE_FORMAT.DATE)
    const dto = new GetCostDto(
      Granularity.DAILY,
      [
        Metric.NET_UNBLENDED_COST,
        Metric.UNBLENDED_COST,
        Metric.AMORTIZED_COST,
        Metric.NET_AMORTIZED_COST,
      ], // TODO: consider remove amortized cost and net amortized cost
      startDate,
      endDate,
      undefined,
      [
        {
          Key: CloudverseTagKeyEnum.AWS,
          Type: GroupDefinitionType.TAG,
        },
      ],
      {
        Dimensions: {
          Key: 'LINKED_ACCOUNT',
          Values: [integration.cloudIdentity],
        },
      },
    )

    const client = new CostExplorerClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: credentials,
    })
    const command = new GetCostAndUsageCommand(dto.toAwsParams())
    try {
      await client.send(command)
      return true
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  async getListMetrics(credentials: AwsCredentialsDto): Promise<boolean> {
    const client = new CloudWatchClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: credentials,
    })
    const listMetricsCommand = new ListMetricsCommand({
      Namespace: AWS_NAMESPACE.EC2,
      MetricName: AwsMetricNameEnum.CpuUtilizationMetrics,
    })

    await client.send(listMetricsCommand)
    return true
  }

  async getAssumeRoleMasterCredentials(memberCredentials) {
    const orgClient = new OrganizationsClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: memberCredentials,
    })
    const describeOrganizationCommand = new DescribeOrganizationCommand({})
    const { Organization } = await orgClient.send(describeOrganizationCommand)
    const masterIdentity = Organization.MasterAccountId

    const stsClient = new STSClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: memberCredentials,
    })

    const assumeRoleCommand = new AssumeRoleCommand({
      RoleArn: AwsUtils.getARNAssumeRoleMasterReadAccountTags(masterIdentity),
      RoleSessionName: `${Math.random()}-${Date.now()}`,
    })
    const { Credentials } = await stsClient.send(assumeRoleCommand)
    return {
      accessKeyId: Credentials.AccessKeyId,
      secretAccessKey: Credentials.SecretAccessKey,
      sessionToken: Credentials.SessionToken,
    }
  }
}
