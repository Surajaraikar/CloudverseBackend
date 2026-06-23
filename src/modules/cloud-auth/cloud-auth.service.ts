import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import {
  CloudProvider,
  Integration,
  IntegrationMethod,
  IntegrationStatus,
} from '@prisma/client'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { GcpConfigsDto } from '@common/dtos/gcp-configs.dto'
import { UpdateIntegrationDto } from '../integrations/dto/update-integration.dto'
import { AwsCredentialsDto } from '@common/dtos/aws-credentials.dto'
import { CallbackIntegrationDto } from './dto/callback-integration.dto'
import { AwsCallbackDto } from './aws/dto/aws-calllback.dto'
import { DOCallbackDto } from './do/dto/callback.dto'
import { CallbackService } from './callback/callback.service'
import { DoCredentialsDto } from '@common/dtos/do-credential.dto'
import { TencentCredentialsDto } from '@common/dtos/tencent-credentials.dto'
import {
  AccountStatus,
  DescribeOrganizationCommand,
  ListAccountsCommand,
  ListTagsForResourceCommand,
  OrganizationsClient,
} from '@aws-sdk/client-organizations'
import { CipherData } from '../../common/types/cipher-credentials'
import { CloudBillingClient } from '@google-cloud/billing'
import { GcpCredentialBody } from '../../common/interfaces/gcp/credentials.interface'
import { GcpBillingAccountInterface } from '../../common/interfaces/gcp/billingAccount.interface'
import { GetGcpProjectHierarchy } from '../integrations/dto/get-gcp-project-hierarchy.input'
import { AzureUtils, HttpUtils, StringUtils, TokenUtil } from '../../utils'
import { GcpProjectInterface } from '../../common/interfaces/gcp/project.interface'
import GcpUtils from '../../utils/gcp.utils'
import { google as googleapis } from 'googleapis'
import { TagType } from './../../@generated/prisma-nestjs-graphql/prisma/tag-type.enum'
import { GcpCredentialsInterface } from '@common/interfaces/gcp-credentials.interface'

import { GetScriptToGrantPermissionDto } from '../integrations/dto/get-script-to-grant-permission.dto'
import { GetAzureSubscriptionsInput } from '../integrations/dto/get-azure-subscriptions.input'
import { AzureSubscriptionsDto } from '../integrations/dto/azure-subscriptions.dto'
import { ProjectsClient } from '@google-cloud/resource-manager'
import DataBricksUtils from '../../utils/databricks.utils'
import { DatabricksStorageConfigurationScript } from '../integrations/dto/databrick-storage-script.dto'
import { DatabricksLogDeliveryConfigurationScript } from '../integrations/dto/databrick-log-configuration-script.dto'
import * as moment from 'moment'
import { GetDatabricksLogDeliveryConfigurationScriptInput } from '../integrations/dto/get-databricks-log-configuration-script.input'
import { DATABRICKS_HISTORICAL_BILLING_MAX_MONTH } from '../../common/constants/databricks.constant'
import { OCIUserAndPermissionScript } from '@modules/integrations/dto/oci-user-permission-script.dto'
import OCIUtils from '@utils/oci.utils'
import { DatadogCredentialsDto } from '@common/dtos/datadog-credentials.dto'
import ProductUtils from '../../utils/product.utils'
import { PermissionType } from 'src/common/enums/permission-type.enum'

const logger = new Logger('CloudAuthService')
@Injectable()
export class CloudAuthService extends CallbackService {
  async callback(dto: CallbackIntegrationDto): Promise<Integration> {
    const { provider, data } = dto
    let iBefore: Integration
    let iAfter: Integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dto = data as AwsCallbackDto
        iBefore = await this.prisma.integration.findFirst({
          where: {
            id: dto.id,
          },
        })
        iAfter = await this.awsCallback(dto)
        break
      }
      case CloudProvider.GCP:
        return null
      case CloudProvider.DO: {
        const dto = data as DOCallbackDto
        const iInfo = await this.extractIntegrationFromToken(dto.callbackToken)
        iBefore = await this.findOneIntegration(iInfo.orgId, iInfo.id)
        iAfter = await this.doCallback(dto)
        break
      }
      case CloudProvider.AZURE: {
        // Disable this function since it's not used
        // TODO: check if this workaround is correct
        // const dto = data as AzureCallbackDto
        // const iInfo = await this.extractIntegrationFromToken(dto.callbackToken)
        // iBefore = await this.findOneIntegration(iInfo.orgId, iInfo.id)
        // iAfter = await this.azureCallback(data as AzureCallbackDto)
        break
      }
      default:
        throw new BadRequestException(ErrorMessage.PROVIDER_NOT_FOUND)
    }

    return iAfter
  }

  async getIdentity(
    provider: CloudProvider,
    credentials:
      | AwsCredentialsDto
      | GcpConfigsDto
      | DoCredentialsDto
      | TencentCredentialsDto
      | DatadogCredentialsDto
      | any,
    variant?: Record<string, unknown>,
  ): Promise<string> {
    switch (provider) {
      // These credentials are decrypted
      case CloudProvider.AWS: {
        return await this.cloudAuthAwsService.getCallerIdentity(credentials)
      }

      case CloudProvider.DO: {
        return await this.cloudAuthDoService.getCallerIdentity(credentials)
      }

      case CloudProvider.GCP: {
        return ''
      }

      case CloudProvider.TCC: {
        return await this.cloudAuthTencentService.getCallerIdentity(credentials)
      }

      case CloudProvider.ALC: {
        return await this.cloudAuthAlcService.getCallerIdentity(credentials)
      }

      case CloudProvider.HUAWEI: {
        const cloudInstance = (variant?.cloudInstance as string) || undefined
        return await this.cloudAuthHuaweiService.getCallerIdentity(
          credentials,
          cloudInstance,
        )
      }

      case CloudProvider.DATADOG: {
        return await this.cloudAuthDatadogService.getCallerIdentity(credentials)
      }

      default:
        return ''
    }
  }

  /**
   *
   * @param orgId The organization ID
   * @param userId The user ID
   * @param id The integration ID
   * @returns Integration
   */
  async checkAccess(
    orgId: number,
    userId: number,
    id: number,
    jobType?: string,
  ): Promise<Integration> {
    const integration = await this.findOneIntegration(orgId, id)
    const isActiveOrg = await ProductUtils.isActiveOrg(orgId, this.prisma)

    if (!isActiveOrg) {
      logger.warn(`Organization ${orgId} is inactive.`)
      throw new BadRequestException(
        `OrgId: ${orgId} ${ErrorMessage.ORGANIZATION_INACTIVE}`,
      )
    }

    const { provider, status } = integration
    let updateData: UpdateIntegrationDto = {}

    if (status === IntegrationStatus.INACTIVE) {
      logger.log(`Integration ${id} is inactive. Returning as-is.`)
      return integration
    }

    const missingData = !integration.variant && !integration.credentials

    const throwMissingData = (providerName: string) => {
      const message = `${providerName}: Integration ID ${id} missing necessary data to connect.`
      logger.warn(message)
      throw new BadRequestException(message)
    }

    try {
      logger.log(`Checking access for Integration ${id}, provider: ${provider}`)

      switch (provider) {
        case CloudProvider.AWS:
          if (missingData) throwMissingData(provider)
          try {
            const credentials =
              await this.cloudAuthAwsService.getAwsCredentials(integration)
            const cloudIdentity =
              await this.cloudAuthAwsService.getCallerIdentity(
                credentials as any,
              )
            //integration.credentials = credentials
            const isConnected =
              await this.cloudAuthAwsService.checkApiAvailability(
                integration,
                jobType,
                credentials as any,
              )
            updateData = { credentials, cloudIdentity, isConnected }
          } catch (e) {
            logger.warn(
              `AWS access check failed for Integration ${id}: ${e.message}`,
              e.stack,
            )
            updateData = { credentials: undefined, isConnected: false }
            throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
          }
          break

        case CloudProvider.AZURE:
          if (missingData) throwMissingData(provider)
          try {
            const isConnected =
              await this.cloudAuthAzureService.checkAZAccessStatus(
                integration,
                jobType,
              )
            updateData = { isConnected }
          } catch (e) {
            logger.warn(
              `Azure access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = {
              isConnected: false,
              variant: undefined,
              message: e.message,
            }
            throw new BadRequestException(e)
          }
          break

        case CloudProvider.DO:
          if (missingData) throwMissingData(provider)
          try {
            const credentials = await this.cloudAuthDoService.getDoCredentials(
              integration,
            )
            updateData = { credentials, isConnected: !!credentials }
          } catch (e) {
            logger.warn(
              `DO access check failed for Integration ${id}: ${e?.response?.message}`,
            )
            updateData = {
              credentials: undefined,
              isConnected: false,
              variant: undefined,
              message: e?.response?.message,
            }
            throw new BadRequestException(e)
          }
          break

        case CloudProvider.GCP:
          if (missingData) throwMissingData(provider)
          try {
            const isConnected =
              await this.cloudAuthGcpService.checkGCPAccessStatus(
                integration,
                jobType,
              )
            updateData = { isConnected }
          } catch (e) {
            logger.warn(
              `GCP access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = { isConnected: false, message: e.message }
            throw new BadRequestException(e)
          }
          break

        case CloudProvider.HUAWEI:
          if (missingData) throwMissingData(provider)
          try {
            const regionProjects =
              await this.cloudAuthHuaweiService.getRegionProjects(integration)
            const isConnected = await this.cloudAuthHuaweiService.checkAccess(
              integration,
            )
            updateData = {
              isConnected,
              variant: {
                ...(integration.variant as Record<string, unknown>),
                regionProjects,
              },
            }
          } catch (e) {
            logger.warn(
              `Huawei access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = { isConnected: false, message: e.message }
            throw new BadRequestException(e)
          }
          break

        case CloudProvider.ALC:
          if (missingData) throwMissingData(provider)
          try {
            const isConnected =
              await this.cloudAuthAlcService.checkALCAccessStatus(
                integration,
                jobType,
              )
            updateData = { isConnected }
          } catch (e) {
            logger.warn(
              `ALC access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = { isConnected: false, message: e.message }
            throw new BadRequestException(e)
          }
          break

        case CloudProvider.TCC:
          if (missingData) throwMissingData(provider)
          try {
            const isConnected =
              await this.cloudAuthTencentService.checkAccessStatus(integration)
            updateData = { isConnected }
          } catch (e) {
            logger.warn(
              `Tencent access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = { isConnected: false, message: e.message }
            throw new BadRequestException(e)
          }
          break

        case CloudProvider.DATABRICKS:
          try {
            const isConnected =
              await this.cloudAuthDatabricksService.checkAccess(integration)
            updateData = { isConnected }
            if (!isConnected) {
              throw new BadRequestException(
                'Databricks logs not delivered yet. Check configuration.',
              )
            }
          } catch (e) {
            logger.warn(
              `Databricks access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = { isConnected: false, message: e.message }
            throw e
          }
          break

        case CloudProvider.ORACLE:
          if (!integration.credentials) throwMissingData(provider)
          try {
            const isConnected =
              await this.cloudAuthOracleService.checkOracleAccessStatus(
                integration,
              )
            if (!isConnected) {
              throw new BadRequestException(
                'Invalid Oracle credentials or region config.',
              )
            }
            updateData = { isConnected }
          } catch (e) {
            logger.warn(
              `Oracle access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = { isConnected: false, message: e.message }
            throw e
          }
          break

        case CloudProvider.DATADOG:
          try {
            const isConnected = await this.cloudAuthDatadogService.checkAccess(
              integration,
            )
            if (!isConnected) {
              throw new BadRequestException('Invalid Datadog API or App Key.')
            }
            updateData = { isConnected }
          } catch (e) {
            logger.warn(
              `Datadog access check failed for Integration ${id}: ${e.message}`,
            )
            updateData = { isConnected: false, message: e.message }
            throw e
          }
          break

        default:
          logger.error(`Unsupported provider: ${provider}`)
          throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
      }

      logger.log(
        `Access verified: provider=${provider}, integrationId=${integration.id}, name=${integration.name}`,
      )

      const updatedIntegration = await this.updateIntegration(
        orgId,
        userId,
        id,
        {
          ...updateData,
          message: '',
          status: IntegrationStatus.ACTIVE,
        },
      )

      this.sharedService.clearIntegrationsCache(orgId).catch((err) => {
        logger.warn(
          `Failed to clear integrations cache for orgId ${orgId}: ${err.message}`,
        )
      })
      return updatedIntegration
    } catch (e) {
      const isSafeToSetError = ![
        IntegrationStatus.INITIALIZING,
        IntegrationStatus.UNCONFIRMED,
        IntegrationStatus.PENDING,
      ].includes(status)

      if (updateData) {
        await this.updateIntegration(orgId, userId, id, {
          ...updateData,
          message: isSafeToSetError ? e?.response?.message : undefined,
          status: isSafeToSetError ? IntegrationStatus.ERROR : undefined,
        })
      }

      logger.error(
        `checkAccess failed for integration ${id} (provider: ${provider}): ${e.message}`,
        e.stack,
      )
      throw e
    }
  }

  async testConnection(integration: Integration): Promise<boolean> {
    const { id, provider } = integration

    try {
      if (!integration.variant && !integration.credentials) {
        throw new BadRequestException(
          `Integration ID ${id} does not have the necessary data to perform the connection to the cloud account!`,
        )
      }

      switch (provider) {
        case CloudProvider.AWS: {
          await this.cloudAuthAwsService.getAwsCredentials(integration)
          break
        }

        case CloudProvider.AZURE: {
          await this.cloudAuthAzureService.checkAZAccessStatus(integration)
          break
        }

        case CloudProvider.DO: {
          await this.cloudAuthDoService.getDoCredentials(integration)
          break
        }

        case CloudProvider.GCP: {
          await this.cloudAuthGcpService.checkGCPAccessStatus(integration)
          break
        }

        case CloudProvider.TCC: {
          await this.cloudAuthTencentService.checkAccessStatus(integration)
          break
        }
        case CloudProvider.DATABRICKS: {
          await this.cloudAuthDatabricksService.checkAccess(integration)
          break
        }
        case CloudProvider.ORACLE: {
          await this.cloudAuthOracleService.checkOracleAccessStatus(integration)
          break
        }
        case CloudProvider.DATADOG: {
          await this.cloudAuthDatadogService.checkAccess(integration)
          break
        }
        default:
          throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
      }

      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Check master account
   * @param integration The integration master
   */
  async checkMasterAccount(integration: Integration) {
    try {
      switch (integration.provider) {
        case CloudProvider.AWS: {
          const credentials = await this.cloudAuthAwsService.getAwsCredentials(
            integration,
          )
          const client = new OrganizationsClient({
            region: 'ap-southeast-1',
            credentials,
          })
          const input = {}
          const command = new DescribeOrganizationCommand(input)
          const response = await client.send(command)
          logger.log(
            `cloudIdentity -->> ${integration?.cloudIdentity} | MasterAccountId ${response?.Organization?.MasterAccountId}`,
          )
          return (
            response?.Organization?.MasterAccountId ===
            integration?.cloudIdentity
          )
        }
        case CloudProvider.GCP: {
          // Currently support for secret key method
          if (
            integration.integrationMethod === IntegrationMethod.USER_IDENTITY
          ) {
            const { credentials, cloudIdentity } = integration
            const decryptedCredentials = await this.securityService.decrypt(
              credentials as CipherData,
            )
            const billingClient = new CloudBillingClient({
              credentials: decryptedCredentials,
            })
            const [projects] = await billingClient.listProjectBillingInfo({
              name: `billingAccounts/${cloudIdentity}`,
            })
            return projects.length > 0
          }
          return false
        }
        default:
          return false
      }
    } catch (error) {
      logger.log(`Check Master Account Failed -->> ${error?.message}`)
      return false
    }
  }

  /**
   * Create children account
   * @param integration The integration master
   */
  async createChildrenAccount(integration: Integration) {
    switch (integration.provider) {
      case CloudProvider.AWS: {
        await this.createChildrenAccountAWS(integration)
        break
      }
      default: {
        logger.log(
          `Children account creating is not support for provider ${integration.provider}`,
        )
      }
    }
  }

  /**
   * Create children account
   * @param integration The integration master
   */
  async createChildrenAccountAWS(integration: Integration) {
    try {
      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )
      const client = new OrganizationsClient({
        region: 'ap-southeast-1',
        credentials,
      })
      let childAccounts = []
      let nextToken: any
      do {
        const input = {
          NextToken: nextToken,
        }
        const command = new ListAccountsCommand(input)
        const response = await client.send(command)
        childAccounts = childAccounts.concat(response.Accounts)
        nextToken = response.NextToken
      } while (nextToken)
      logger.log(`List of accounts -->> ${JSON.stringify(childAccounts)}`)
      const memberIntegrationDb = await this.prisma.integration.findMany({
        where: {
          parentId: integration.id,
          isDeleted: false,
          orgId: integration.orgId,
        },
      })
      logger.log('Total child account :>>', childAccounts.length)
      const createdIntegrations = await this.prisma.integration.findMany({
        where: {
          isDeleted: false,
          orgId: integration.orgId,
        },
        select: {
          cloudIdentity: true,
        },
      })

      const createdIntegrationsIds = createdIntegrations.map(
        (i) => i.cloudIdentity,
      )

      const memberIntegrationDbCloudIds = memberIntegrationDb.map(
        (i) => i.cloudIdentity,
      )
      const mapMemberCloudIdToIntegrationId = memberIntegrationDb.reduce(
        (a, v) => ({ ...a, [v.cloudIdentity]: v.id }),
        {},
      )

      const updateIntegrationIds = []
      const deleteIntegrationIds = []
      for (const item of childAccounts) {
        // Checking existed integration
        if (createdIntegrationsIds.includes(item.Id)) continue
        // Checking master account
        if (item.Id === integration.cloudIdentity) continue
        // Checking existed integration
        if (memberIntegrationDbCloudIds.includes(item.Id)) {
          updateIntegrationIds.push(mapMemberCloudIdToIntegrationId[item.Id])
          continue
        }
        // Checking account status SUSPENDED
        if (item.Status === AccountStatus.SUSPENDED) {
          deleteIntegrationIds.push(mapMemberCloudIdToIntegrationId[item.Id])
          continue
        }

        const newIntegration = {
          orgId: integration.orgId,
          userId: integration.userId,
          cloudIdentity: item.Id,
          name: item.Name,
          status: IntegrationStatus.UNCONFIRMED,
          provider: CloudProvider.AWS,
          parentId: integration.id,
          isConnected: false,
          isSyncHistorical: false,
          message: '',
          integrationMethod: IntegrationMethod.ADMIN_IDENTITY,
          isDeleted: false,
          updatedBy: integration.userId,
        }

        await this.prisma.integration.create({
          data: newIntegration,
        })
      }

      if (updateIntegrationIds.length) {
        await this.prisma.integration.updateMany({
          data: { isDeleted: false },
          where: { id: { in: updateIntegrationIds } },
        })
      }

      if (deleteIntegrationIds.length) {
        // can not hard delete because of foreign key
        await this.prisma.integration.updateMany({
          data: { isDeleted: true },
          where: { id: { in: deleteIntegrationIds } },
        })
      }

      this.sharedService.clearIntegrationsCache(integration.orgId)
      await this.syncAccountTagsByMasterAccount(integration)
    } catch (error) {
      logger.error(`Create Children Account Failed -->> ${error?.message}`)
      throw error
    }
  }

  async syncAccountTagsByMasterAccount(masterAccount: Integration) {
    const intergrations = await this.prisma.integration.findMany({
      where: {
        orgId: masterAccount.orgId,
        isDeleted: false,
        OR: [
          {
            parentId: masterAccount.id,
          },
          {
            id: masterAccount.id,
          },
        ],
      },
    })

    for (const item of intergrations) {
      await this.addAccountTags(item, masterAccount)
    }
  }

  async addAccountTags(integration: Integration, masterAccount?: Integration) {
    try {
      const provider = integration.provider
      let transform = []
      switch (provider) {
        case CloudProvider.AWS: {
          if (integration.parentId) {
            masterAccount = await this.prisma.integration.findFirst({
              where: {
                id: integration.parentId,
              },
            })
          }

          transform = await this.addAccountTagsAWS(integration, masterAccount)
          break
        }
        case CloudProvider.GCP: {
          transform = await this.addAccountTagsGCP(integration)
          break
        }
        case CloudProvider.AZURE: {
          transform = await this.addAccountTagsAzure(integration)
          break
        }
        default:
          break
      }

      logger.log({
        describe: '_addAccountTags',
        transform: JSON.stringify(transform),
        provider,
        integrationId: integration.id,
      })

      if (transform.length) {
        await this.insertAccountTags(integration, transform)
      }
    } catch (error) {
      logger.warn(
        `Add Account Tags [${integration.provider}][${integration.id}] Failed -->> ${error?.message}`,
      )
    }
  }

  async addAccountTagsAWS(
    integration: Integration,
    masterAccount?: Integration,
  ) {
    let credentials: any
    if (masterAccount) {
      credentials = await this.cloudAuthAwsService.getAwsCredentials(
        masterAccount,
      )
    } else {
      const memberCredentials =
        await this.cloudAuthAwsService.getAwsCredentials(integration)
      credentials =
        this.cloudAuthAwsService.getAssumeRoleMasterCredentials(
          memberCredentials,
        )
    }

    const client = new OrganizationsClient({
      region: 'ap-southeast-1',
      credentials,
    })

    let tags = []
    let nextToken: any
    do {
      const command = new ListTagsForResourceCommand({
        ResourceId: integration.cloudIdentity,
        NextToken: nextToken,
      })
      const response = await client.send(command)
      tags = tags.concat(response.Tags)
      nextToken = response.NextToken
    } while (nextToken)

    const transform = tags.map((tag) => ({
      orgId: integration.orgId,
      type: TagType.ACCOUNT,
      key: tag.Key,
      value: tag.Value,
    }))

    return transform
  }

  async addAccountTagsAzure(integration: Integration) {
    const { cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      integration.credentials as CipherData,
    )

    const accessToken = await AzureUtils.getAccessToken(decryptedCredentials)
    let tags = []
    const res = await HttpUtils.getJson(
      `${process.env.AZURE_MANAGEMENT_REST_API}/subscriptions/${cloudIdentity}/providers/Microsoft.Resources/tags/default?api-version=2021-04-01`,
      {},
      {
        Authorization: `Bearer ${accessToken}`,
      },
    )
    const { properties } = res
    if (properties?.tags) {
      tags = Object.keys(properties.tags).map((key) => ({
        orgId: integration.orgId,
        type: TagType.ACCOUNT,
        key,
        value: properties.tags[key],
      }))
    }
    return tags
  }

  async addAccountTagsGCP(integration: Integration) {
    const { credentials, cloudIdentity: project } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new ProjectsClient({
      credentials: decryptedCredentials as GcpCredentialsInterface,
      project,
    })
    const projectName = `projects/${project}`
    const [result] = await client.getProject({ name: projectName })
    const tags = result.labels
    const transform = []

    Object.keys(tags).forEach((key) => {
      const option = {
        orgId: integration.orgId,
        type: TagType.ACCOUNT,
        key: key,
        value: tags[key],
      }
      transform.push(option)
    })

    return transform
  }

  async insertAccountTags(integration, data) {
    const mapping = {}
    data.forEach((item) => {
      mapping[item.key] = item.value
    })

    // add Tags
    await this.prisma.tag.createMany({ data: data, skipDuplicates: true })
    const tagRecords = await this.prisma.tag.findMany({
      where: {
        orgId: integration.orgId,
        type: TagType.ACCOUNT,
        isDeleted: false,
      },
    })

    const insertedTags = []
    tagRecords.forEach((tag) => {
      if (mapping[tag.key] && mapping[tag.key] === tag.value) {
        insertedTags.push(tag)
      }
    })

    const transformTagAccountMapping = insertedTags.map((tag) => ({
      integrationId: integration.id,
      tagId: tag.id,
    }))

    if (transformTagAccountMapping.length) {
      // delete here
      await this.removeAccountTags(integration)
      // add Tags mapping
      await this.prisma.accountTagMapping.createMany({
        data: transformTagAccountMapping,
        skipDuplicates: true,
      })
    }
  }

  async removeAccountTags(integration: Integration) {
    const tagAccount = await this.prisma.accountTagMapping.findMany({
      where: {
        integrationId: integration.id,
      },
    })

    if (tagAccount.length) {
      await this.prisma.accountTagMapping.deleteMany({
        where: {
          integrationId: integration.id,
        },
      })
    }
  }

  async getBillingAccountHierarchy(
    orgId: number,
    credentialsObj: GetGcpProjectHierarchy,
  ): Promise<GcpBillingAccountInterface> {
    let credential: GcpCredentialBody = {}
    try {
      credential = await new googleapis.auth.GoogleAuth().getCredentials()
    } catch (e) {
      logger.error(
        `Failed to get CloudVerse GCP credential, please check in backend, err: ${JSON.stringify(
          e,
        )}`,
      )
    }
    const { billingAccountId, datasetName, billingProjectId } = credentialsObj
    return this.cloudAuthGcpService.getBillingAccountHierarchy(
      orgId,
      credential,
      billingAccountId,
      datasetName,
      billingProjectId,
    )
  }

  async getProjectInfoMapping(
    orgId: number,
    credentials: GcpCredentialBody,
    billingAccountId: string,
    datasetName?: string,
    billingProjectId?: string,
  ): Promise<{ [key: string]: GcpProjectInterface }> {
    const res: { [key: string]: GcpProjectInterface } = {}
    try {
      const projectHierarchy =
        await this.cloudAuthGcpService.getBillingAccountHierarchy(
          orgId,
          credentials,
          billingAccountId,
          datasetName,
          billingProjectId,
        )
      this.recursiveMapProject(projectHierarchy, res)
    } catch (e) {
      logger.warn(
        `Failed to get project hierarchy mapping of billing account: ${billingAccountId}`,
      )
    }
    return res
  }
  recursiveMapProject(
    projectHierarchy: GcpBillingAccountInterface,
    mapResult: { [key: string]: GcpProjectInterface },
  ) {
    const { projects, subAccounts } = projectHierarchy
    for (const project of projects) {
      mapResult[project.projectId] = project
    }
    for (const account of subAccounts) {
      this.recursiveMapProject(account, mapResult)
    }
  }

  async getScriptToGrantPermission(
    orgId: number,
    dto: GetScriptToGrantPermissionDto,
  ): Promise<string> {
    const { provider, permissionType } = dto
    switch (provider) {
      case CloudProvider.GCP:
        return this.getScriptToEnableApiGCP(
          dto.organizationId,
          dto.projectIds,
          permissionType,
        )
      case CloudProvider.AZURE: {
        const currentSubscriptions = await this.prisma.integration.findMany({
          where: {
            orgId,
            provider: CloudProvider.AZURE,
            isDeleted: false,
          },
          select: {
            cloudIdentity: true,
          },
        }) // Get all current subscriptions
        dto.projectIds.push(
          ...currentSubscriptions.map((sub) => sub.cloudIdentity),
        )
        return AzureUtils.buildRoleAssignmentScript(
          dto.projectIds,
          dto.clientId,
          permissionType,
        )
      }
      default:
        return 'This provider is not supported!'
    }
  }

  async getScriptToEnableApiGCP(
    organizationId: string,
    projectIds?: string[],
    permissionType: PermissionType = PermissionType.BASIC,
  ): Promise<string> {
    let credentialEmail = ''
    try {
      const credential = await new googleapis.auth.GoogleAuth().getCredentials()
      credentialEmail = credential.client_email
    } catch (e) {
      logger.error(
        'Failed to get CloudVerse GCP credential, please check in backend.',
      )
    }

    const res = GcpUtils.buildScriptToGrantPermission(
      credentialEmail,
      organizationId,
      projectIds,
      permissionType,
    )
    return res
  }

  getScriptToEnableApi(projectIds?: string[]): string {
    const res = GcpUtils.buildScriptToEnableApi(projectIds)
    return res
  }

  getDatabricksStorageConfigurationScript(): DatabricksStorageConfigurationScript {
    // Generate bucket id
    const bucketId = process.env.DATABRICKS_S3_BUCKET

    // Generate storage configuration script
    const storageConfigurationScript =
      DataBricksUtils.generateStorageConfigurationScript(bucketId)

    // Generate credential configuration script
    const databricksCloudVerseArn = process.env.DATABRICKS_ARN
    const credentialsConfigurationScript =
      DataBricksUtils.generateCredentialConfigurationScript(
        databricksCloudVerseArn,
      )
    return {
      storageConfigurationScript,
      credentialsConfigurationScript,
    }
  }

  getDatabricksLogDeliveryConfigurationScript(
    dto: GetDatabricksLogDeliveryConfigurationScriptInput,
    orgId: number,
  ): DatabricksLogDeliveryConfigurationScript {
    const { databricksCredentialId, databricksStorageConfigId } = dto
    const uuid = StringUtils.makeUuid()
    const deliveryPathPrefix = `${orgId}/${uuid}`

    const callbackToken = TokenUtil.createTokenJwt(
      {
        orgId,
        uuid,
        prefix: deliveryPathPrefix,
        provider: CloudProvider.DATABRICKS,
      },
      process.env.JWT_SECRET,
    )

    // Generate delivery start time, 6 months ago
    const deliveryStartTime = moment
      .utc()
      .subtract(DATABRICKS_HISTORICAL_BILLING_MAX_MONTH, 'months')
      .format('YYYY-MM')

    // Generate log delivery configuration script
    const logDeliveryConfigurationScript =
      DataBricksUtils.generateLogDeliveryConfigurationScript(
        databricksCredentialId,
        databricksStorageConfigId,
        deliveryPathPrefix,
        deliveryStartTime,
      )
    return {
      callbackToken,
      logDeliveryConfigurationScript,
    }
  }

  // START OCI
  getOciUserAndPermissionScript(): OCIUserAndPermissionScript {
    return OCIUtils.generateOciUserAndPermissionScript()
  }
  // END OCI

  async getAzureSubscriptions(
    orgId: number,
    dto: GetAzureSubscriptionsInput,
  ): Promise<AzureSubscriptionsDto> {
    try {
      const {
        billingAccountId,
        clientId,
        clientSecret,
        tenantId,
        subscriptionId,
      } = dto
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
      const res = await AzureUtils.fetchAzureSubscription(
        credentials,
        billingAccountId,
      )

      const currentSubscriptions = await this.prisma.integration.findMany({
        where: {
          orgId,
          provider: CloudProvider.AZURE,
          isDeleted: false,
        },
        select: {
          cloudIdentity: true,
        },
      })
      const currentSubscriptionsChecking = new Set()
      currentSubscriptions.forEach((sub) => {
        currentSubscriptionsChecking.add(sub.cloudIdentity)
      })
      return {
        subscriptions:
          res.map((sub) => ({
            ...sub,
            isAvailable: !currentSubscriptionsChecking.has(sub.subscriptionId),
          })) || [],
      }
    } catch (e) {
      logger.warn(`Failed to get Azure subscriptions: ${e}`)
      return {
        subscriptions: [],
        errorMessage: `Failed to get Azure subscriptions: ${e}`,
      }
    }
  }
}
