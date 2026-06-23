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
  ListICD10CMInferenceJobsCommand,
} from '@aws-sdk/client-comprehendmedical'

@Injectable()
export class ComprehendMedicalICD10CMInferenceJobService
  implements CloudResourceInterface
{
  private logger = new Logger(ComprehendMedicalICD10CMInferenceJobService.name)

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
        // List ICD10CMInferenceJob from AWS (raw data)
        const response = await this.getListICD10CMInferenceJob(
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

  async getListICD10CMInferenceJob(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name, cloudIdentity } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching ComprehendMedical ICD10CM Inference Job with name ${name} and id ${id}`,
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
        const inferenceJobs = await this.getListICD10CMInferenceJobFromAWS(
          cloudFormationClient,
        )

        for (const job of inferenceJobs) {
          const jobArn = `arn:aws:comprehendmedical:${region}:${cloudIdentity}:ICD10CMinferencejob/${job.JobId}`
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
            `Job ${jobInfoId} - [ENOTFOUND] Fetching ComprehendMedical ICD10CM Inference Job with name ${name} and id ${id} in region ${region}, message: ${error.message}`,
          )
          errorMessages.push(error.message)
          continue
        }

        this.logger.warn(
          `Job ${jobInfoId} - Error when fetching ComprehendMedical ICD10CM Inference Job with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.warn(
        `Job ${jobInfoId} - Error when fetching ComprehendMedical ICD10CM Inference Job with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async getListICD10CMInferenceJobFromAWS(
    comprehendMedicalClient: ComprehendMedicalClient,
  ): Promise<Array<ComprehendMedicalAsyncJobProperties>> {
    const inferenceJobs: Array<ComprehendMedicalAsyncJobProperties> = []
    let nextToken: string | undefined = undefined

    do {
      const command = new ListICD10CMInferenceJobsCommand({
        NextToken: nextToken,
      })
      const response = await comprehendMedicalClient.send(command)

      nextToken = response.NextToken

      inferenceJobs.push(...response.ComprehendMedicalAsyncJobPropertiesList)
    } while (nextToken)
    return inferenceJobs
  }
}
