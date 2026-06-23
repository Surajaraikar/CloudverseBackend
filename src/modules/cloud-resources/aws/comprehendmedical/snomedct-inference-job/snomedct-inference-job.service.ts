import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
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
  ComprehendMedicalAsyncJobProperties,
  ComprehendMedicalClient,
  ListSNOMEDCTInferenceJobsCommand,
} from '@aws-sdk/client-comprehendmedical'

@Injectable()
export class ComprehendMedicalSNOMEDCTInferenceJobService
  implements CloudResourceInterface
{
  private logger = new Logger(ComprehendMedicalSNOMEDCTInferenceJobService.name)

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
        // List SNOMEDCT Inference Job from AWS (raw data)
        const response = await this.getListSNOMEDCTInferenceJob(
          integration,
          jobInfoId,
        )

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

  async getListSNOMEDCTInferenceJob(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching ComprehendMedical SNOMEDCT Inference Job with name ${name} and id ${id}`,
    )

    const cloudData: Array<ResourceDataCreateInterface> = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus: JobStatus = JobStatus.SUCCESS

    const enabledRegions = await this.clientAccountService.listEnableRegions(
      integration,
    )

    for (const region of enabledRegions) {
      try {
        const cloudFormationClient = new ComprehendMedicalClient({
          region,
          credentials: decryptedCredentials,
        })
        const inferenceJobs = await this.getListSNOMEDCTInferenceJobFromAWS(
          cloudFormationClient,
        )

        for (const job of inferenceJobs) {
          const jobArn = `arn:aws:comprehendmedical:${region}:${cloudIdentity}:NOMEDCTinferencejob/${job.JobId}`
          job['region'] = region
          job['arn'] = jobArn

          cloudData.push({
            cloudId: jobArn,
            name: job.JobName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: job,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        if (error.code === 'ENOTFOUND') {
          // This error is thrown when the region is not supported by the service
          // Example: getaddrinfo ENOTFOUND
          this.logger.log(
            `Job ${jobInfoId} - [ENOTFOUND] Fetching ComprehendMedical SNOMEDCT Inference Job with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching ComprehendMedical SNOMEDCT Inference Job with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching ComprehendMedical SNOMEDCT Inference Job with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListSNOMEDCTInferenceJobFromAWS(
    comprehendMedicalClient: ComprehendMedicalClient,
  ): Promise<Array<ComprehendMedicalAsyncJobProperties>> {
    const phiDetecionJobs: Array<ComprehendMedicalAsyncJobProperties> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListSNOMEDCTInferenceJobsCommand({
        NextToken: nextToken,
      })
      const response = await comprehendMedicalClient.send(command)

      nextToken = response.NextToken

      phiDetecionJobs.push(...response.ComprehendMedicalAsyncJobPropertiesList)
    } while (nextToken)
    return phiDetecionJobs
  }
}
