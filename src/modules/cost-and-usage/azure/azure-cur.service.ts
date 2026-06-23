import {
  Injectable,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CostAndUsageBase } from '../base/cost-and-usage.base'
import { CloudProvider, Prisma } from '@prisma/client'
import { CheckConnectionToCurEntity } from '../entities/check-connection-to-cur.entity'
import { CurConfigDetailEntity } from '../entities/cur-config-detail.entity'
import { AzureConfigureCurInput } from '../dto/azure-configure-cur.input'
import { AzureUpdateCurConfigInput } from '../dto/azure-update-cur-config.input'
import { RedisCacheService } from '../../redis-cache/redis-cache.service'
import { RedisCacheUtils, AzureUtils } from '@utils'
import { CACHE_LIST_INTEGRATIONS } from '@common/constants/redis-cache-key.constants'
import { BlobServiceClient } from '@azure/storage-blob'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'

@Injectable()
export class AzureCostAndUsageService extends CostAndUsageBase<
  AzureConfigureCurInput,
  AzureUpdateCurConfigInput,
  CurConfigDetailEntity
> {
  constructor(
    protected readonly prisma: PrismaService,
    private readonly redisCacheService: RedisCacheService,
    private readonly securityService: SecurityService,
  ) {
    super(prisma, CloudProvider.AZURE)
  }

  getCurConfigUrl() {
    return 'https://portal.azure.com/#blade/Microsoft_Azure_CostManagement/CostBillingHub/exportsBlade'
  }

  async checkConnectionToCur(
    integrationId: number,
  ): Promise<CheckConnectionToCurEntity> {
    try {
      const integration = await this.prisma.integration.findUnique({
        where: { id: integrationId },
        // include: { credentials: true },
      })

      if (!integration || !integration.curConfig) {
        throw new Error(`CUR integration ${integrationId}: missing cur config`)
      }

      const curObj = integration.curConfig as Prisma.JsonObject
      const isCompletedConfig =
        !!curObj.name &&
        !!curObj.storageAccount &&
        !!curObj.storageContainer &&
        !!curObj.storageDirectory

      if (!isCompletedConfig) {
        throw new Error(
          `CUR integration ${integrationId}: missing required fields (export name, storage account, container, directory)`,
        )
      }

      // Decrypt credentials and check Azure storage connection
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials as CipherData,
      )

      const { tenantId, clientId, clientSecret } = decryptedCredentials
      if (!tenantId || !clientId || !clientSecret) {
        throw new Error('Missing Azure credentials for storage access')
      }

      // Create credential for Azure storage access
      const credential = AzureUtils.getClientSecretCredential(
        tenantId,
        clientId,
        clientSecret,
      )

      // Create BlobServiceClient
      const storageAccount = curObj.storageAccount as string
      const storageContainer = curObj.storageContainer as string
      const storageDirectory = curObj.storageDirectory as string

      const blobServiceClient = new BlobServiceClient(
        `https://${storageAccount}.blob.core.windows.net`,
        credential,
      )

      // Get container client
      const containerClient =
        blobServiceClient.getContainerClient(storageContainer)

      // Check if container exists
      const containerExists = await containerClient.exists()
      if (!containerExists) {
        throw new Error(
          `Storage container '${storageContainer}' does not exist`,
        )
      }

      // List blobs in the specified directory to check if path is accessible
      const prefix = storageDirectory.endsWith('/')
        ? storageDirectory
        : `${storageDirectory}/`
      const listBlobsResponse = containerClient.listBlobsFlat({
        prefix,
        // maxPageSize: 1,
      })

      // Try to get at least the first page to verify access
      await listBlobsResponse.next()

      this.logger.log(
        `Azure CUR storage validated for integration ${integrationId}`,
      )

      return {
        isSuccess: true,
        message: 'Azure CUR setup is complete and storage is accessible',
      }
    } catch (error) {
      this.logger.error(
        `Error while checking Azure CUR setup ${integrationId}: ${error}`,
      )
      return {
        isSuccess: false,
        message: error.message,
      }
    }
  }

  async configureCur(
    input: AzureConfigureCurInput,
  ): Promise<CurConfigDetailEntity> {
    const {
      integrationId,
      name,
      storageAccount,
      storageContainer,
      storageDirectory,
      type,
    } = input

    try {
      const curConfigData = {
        name: name,
        storageAccount: storageAccount,
        storageContainer: storageContainer,
        storageDirectory: storageDirectory,
        type: type || 'MCA', // default to 'MCA' if not provided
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
        this.redisCacheService.del(parentOrgIntegrationKey),
      )
      for (const subOrg of subOrgIds) {
        const subOrgIntegrationKey = RedisCacheUtils.buildKey(
          CACHE_LIST_INTEGRATIONS,
          subOrg.orgId,
          '*',
        )
        clearCachePromises.push(
          this.redisCacheService.del(subOrgIntegrationKey),
        )
      }
      await Promise.allSettled(clearCachePromises)

      return {
        integrationId,
        name: curObj?.name?.toString(),
        storageAccount: curObj?.storageAccount?.toString(),
        storageContainer: curObj?.storageContainer?.toString(),
        storageDirectory: curObj?.storageDirectory?.toString(),
        type: curObj?.type?.toString(),
      }
    } catch (error) {
      this.logger.error(
        `Error while configuring Azure CUR integration ${integrationId}: ${error}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async updateCurConfig(
    input: AzureUpdateCurConfigInput,
  ): Promise<CurConfigDetailEntity> {
    const {
      integrationId,
      name,
      storageAccount,
      storageContainer,
      storageDirectory,
      type,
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
        ...(name && { name: name }),
        ...(storageAccount && { storageAccount: storageAccount }),
        ...(storageContainer && { storageContainer: storageContainer }),
        ...(storageDirectory && { storageDirectory: storageDirectory }),
        ...(type && { type: type }),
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
        this.redisCacheService.del(parentOrgIntegrationKey),
      )
      for (const subOrg of subOrgIds) {
        const subOrgIntegrationKey = RedisCacheUtils.buildKey(
          CACHE_LIST_INTEGRATIONS,
          subOrg.orgId,
          '*',
        )
        clearCachePromises.push(
          this.redisCacheService.del(subOrgIntegrationKey),
        )
      }
      await Promise.allSettled(clearCachePromises)

      return {
        integrationId,
        name: curObj?.name?.toString(),
        storageAccount: curObj?.storageAccount?.toString(),
        storageContainer: curObj?.storageContainer?.toString(),
        storageDirectory: curObj?.storageDirectory?.toString(),
        type: curObj?.type?.toString(),
      }
    } catch (error) {
      this.logger.error(
        `Error while updating Azure CUR configuration for integration ${integrationId}: ${error}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }

  async getCurConfigDetailById(
    integrationId: number,
  ): Promise<CurConfigDetailEntity> {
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
        name: curObj?.name?.toString(),
        storageAccount: curObj?.storageAccount?.toString(),
        storageContainer: curObj?.storageContainer?.toString(),
        storageDirectory: curObj?.storageDirectory?.toString(),
        type: curObj?.type?.toString(),
      }
    } catch (error) {
      this.logger.error(
        `Error while getting the Azure CUR configuration of integration ${integrationId}: ${error}`,
      )
      throw new InternalServerErrorException(error.message)
    }
  }
}
