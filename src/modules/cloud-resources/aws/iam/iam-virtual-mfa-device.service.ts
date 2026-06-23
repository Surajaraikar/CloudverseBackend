import { Injectable, Logger } from '@nestjs/common'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudProvider,
  Integration,
  JobStatus,
  ResourceDataState,
} from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import {
  IAMClient,
  ListVirtualMFADevicesRequest,
  VirtualMFADevice,
  ListVirtualMFADevicesCommand,
} from '@aws-sdk/client-iam'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class IAMVirtualMfaDeviceService implements CloudResourceInterface {
  private logger = new Logger(IAMVirtualMfaDeviceService.name)

  constructor(
    private readonly clientAccountService: ClientAccountService,
    private readonly securityService: SecurityService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        // List IAM Virtual MFA Device from AWS (raw data)
        const response = await this.listVirtualMFADevice(integration, jobInfoId)

        // Return the result to save to DB
        return {
          cloudData: response.cloudData,
          regions: response.regions,
          syncStatus: response.syncStatus,
        }
      }
      default:
        this.logger.debug(`Job ${jobInfoId} not implement in ${provider}`)
        return {
          cloudData: [],
          syncStatus: JobStatus.ERROR,
        }
    }
  }

  async listVirtualMFADevice(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching IAM Virtual MFA Device with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const region = AwsRegionsEnum.VIRGINIA

    try {
      const iamClient = new IAMClient({
        region,
        credentials: decryptedCredentials,
      })
      const devices = await this.listVirtualMFADeviceFromAWS(iamClient)

      for (const device of devices) {
        const { SerialNumber } = device

        device['arn'] = SerialNumber
        device['region'] = region
        device['Tags'] = await this.clientAccountService.listTagsByArn(
          integration,
          SerialNumber,
          region,
        )

        const data = {
          cloudId: SerialNumber,
          name: SerialNumber,
          resourceState: ResourceDataState.UNKNOWN,
          regionId: region,
          jobInfoId,
          variant: device,
        }

        cloudData.push(data)
      }

      listRegionSyncSuccess.push(region)
    } catch (error) {
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Virtual MFA Device with name ${name} and id ${id} in region ${region}`,
      )
      errorMessages.push(error.message)
      syncStatus = JobStatus.ERROR
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching IAM Virtual MFA Device with name ${name} and id ${id}, error messages: ${errorMessages.join(
          ', ',
        )}`,
      )
    }

    return {
      cloudData,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async listVirtualMFADeviceFromAWS(
    iamClient: IAMClient,
  ): Promise<Array<VirtualMFADevice>> {
    const instances: Array<VirtualMFADevice> = []
    let nextMarker: string | undefined = undefined
    let isTruncated: boolean = false

    do {
      const params: ListVirtualMFADevicesRequest = {
        ...(isTruncated && { Marker: nextMarker }),
      }

      const command = new ListVirtualMFADevicesCommand(params)
      const response = await iamClient.send(command)

      nextMarker = response.Marker
      isTruncated = response.IsTruncated

      instances.push(...response.VirtualMFADevices)
    } while (isTruncated)
    return instances
  }
}
