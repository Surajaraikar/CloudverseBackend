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
  CloudWatchClient,
  DescribeAlarmsCommand,
  DescribeAlarmsOutput,
} from '@aws-sdk/client-cloudwatch'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { DescribeAlarmsInput } from '@aws-sdk/client-cloudwatch/dist-types/models/models_0'

@Injectable()
export class CloudwatchAlarmService implements CloudResourceInterface {
  private logger = new Logger(CloudwatchAlarmService.name)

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
        // List CloudWatch Alarm from AWS (raw data)
        const response = await this.listAlarms(integration, jobInfoId)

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

  async listAlarms(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Cloudwatch Alarm with name ${name} and id ${id}`,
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
        const cloudWatchClient = new CloudWatchClient({
          region,
          credentials: decryptedCredentials,
        })
        const alarms = await this.listAlarmsFromAWS(cloudWatchClient)

        for (const alarm of alarms) {
          const { CompositeAlarms, MetricAlarms } = alarm

          for (const metricAlarm of MetricAlarms) {
            metricAlarm['arn'] = metricAlarm.AlarmArn
            metricAlarm['region'] = region
            metricAlarm['Tags'] = await this.clientAccountService.listTagsByArn(
              integration,
              metricAlarm.AlarmArn,
              region,
            )

            cloudData.push({
              cloudId: metricAlarm.AlarmArn,
              name: metricAlarm.AlarmName,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: metricAlarm,
            })
          }

          for (const compositeAlarm of CompositeAlarms) {
            compositeAlarm['arn'] = compositeAlarm.AlarmArn
            compositeAlarm['region'] = region
            compositeAlarm['Tags'] =
              await this.clientAccountService.listTagsByArn(
                integration,
                compositeAlarm.AlarmArn,
                region,
              )

            cloudData.push({
              cloudId: compositeAlarm.AlarmArn,
              name: compositeAlarm.AlarmName,
              resourceState: ResourceDataState.UNKNOWN,
              regionId: region,
              jobInfoId,
              variant: compositeAlarm,
            })
          }
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Cloudwatch Alarm with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Cloudwatch Alarm with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  private async listAlarmsFromAWS(
    cloudWatchClient: CloudWatchClient,
  ): Promise<Array<DescribeAlarmsOutput>> {
    const alarms: Array<DescribeAlarmsOutput> = []
    let nextToken: string | undefined = undefined

    do {
      const params: DescribeAlarmsInput = {
        NextToken: nextToken,
        AlarmTypes: ['CompositeAlarm', 'MetricAlarm'],
      }

      const command = new DescribeAlarmsCommand(params)
      const response = await cloudWatchClient.send(command)

      const { NextToken } = response
      nextToken = NextToken

      alarms.push(response)
    } while (nextToken)
    return alarms
  }
}
