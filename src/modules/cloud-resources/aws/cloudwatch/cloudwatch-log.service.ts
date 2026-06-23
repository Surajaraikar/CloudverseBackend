import { Injectable, Logger } from '@nestjs/common'
import { ClientAccountService } from '@modules/cloud-resources/aws/client-account/client-account.service'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudProvider,
  Integration,
  IntegrationStatus,
  JobStatus,
  Prisma,
  ResourceDataState,
} from '@prisma/client'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CipherData } from '@common/types/cipher-credentials'
import {
  CloudWatchLogsClient,
  DescribeLogGroupsCommand,
  DescribeLogGroupsCommandInput,
  DescribeLogGroupsCommandOutput,
  ListTagsForResourceCommand,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from '@aws-sdk/client-cloudwatch-logs'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { isEmpty } from 'lodash'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { IAwsCloudWatchLogGroup } from '@common/interfaces/aws-cloudwatch.interface'
import { TagService } from '@modules/tag/tag.service'

@Injectable()
export class CloudwatchLogService implements CloudResourceInterface {
  private logger = new Logger(CloudwatchLogService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly tagService: TagService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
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
        // List CloudWatch Logs from AWS (raw data)
        const response = await this.listLogGroups(integration, jobInfoId)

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

  async listLogGroups(
    integration: Integration,
    jobInfoId: number,
  ): Promise<ResourceDataCustomInterface> {
    const { id, credentials, name } = integration

    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    this.logger.debug(
      `Job ${jobInfoId} - Fetching Cloudwatch Log Groups with name ${name} and id ${id}`,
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
        const cloudWatchClient = new CloudWatchLogsClient({
          region,
          credentials: decryptedCredentials,
        })
        const logGroups = await this.listLogGroupsFromAWS(cloudWatchClient)

        for (const logGroup of logGroups) {
          logGroup['region'] = region
          logGroup['Tags'] = await this.clientAccountService.listTagsByArn(
            integration,
            logGroup.logGroupArn,
            region,
          )

          cloudData.push({
            cloudId: logGroup.logGroupArn,
            name: logGroup.logGroupName,
            resourceState: ResourceDataState.UNKNOWN,
            regionId: region,
            jobInfoId,
            variant: logGroup,
          })
        }

        listRegionSyncSuccess.push(region)
      } catch (error) {
        this.logger.error(
          `Job ${jobInfoId} - Error when fetching Cloudwatch Log Groups with name ${name} and id ${id} in region ${region}`,
        )
        errorMessages.push(error.message)
        syncStatus = JobStatus.ERROR
      }
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Job ${jobInfoId} - Error when fetching Cloudwatch Log Groups with name ${name} and id ${id}, error messages: ${errorMessages.join(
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

  async syncAwsCloudWatch(
    orgId: number,
    region: string,
    tags: string[],
  ): Promise<void> {
    try {
      const integrations = await this.prisma.integration.findMany({
        where: {
          orgId,
          isDeleted: false,
          provider: CloudProvider.AWS,
          status: IntegrationStatus.ACTIVE,
        },
      })

      for (const integration of integrations) {
        this.logger.log({
          describe: '_syncAwsCloudWatch',
          integrationId: integration.id,
          orgId: integration.orgId,
        })

        await this.processLogGroups(region, integration, orgId, tags)
      }
    } catch (error) {
      this.logger.error(error)
    }
  }

  private async processLogGroups(
    region: string,
    integration: Integration,
    orgId: number,
    tags: string[],
  ): Promise<void> {
    let nextPageToken: string | undefined = undefined

    do {
      const credentials: AwsCredentialsInterface =
        await this.cloudAuthAwsService.getAwsCredentials(integration)

      const client: CloudWatchLogsClient = new CloudWatchLogsClient({
        region,
        credentials,
      })

      const response = await this.describeLogGroups(client, nextPageToken)
      const logGroups = response.logGroups as IAwsCloudWatchLogGroup[]

      for (const logGroup of logGroups) {
        await this.processLogGroup(client, integration, orgId, logGroup, tags)
      }

      nextPageToken = response.nextToken
    } while (nextPageToken)
  }

  private async describeLogGroups(
    client: CloudWatchLogsClient,
    nextPageToken?: string,
  ): Promise<DescribeLogGroupsCommandOutput> {
    const logGroupsCommandInput: DescribeLogGroupsCommandInput = {
      includeLinkedAccounts: true,
      nextToken: nextPageToken,
    }

    const command = new DescribeLogGroupsCommand(logGroupsCommandInput)
    return client.send(command)
  }

  private async listLogGroupTags(
    client: CloudWatchLogsClient,
    logGroupArn: string,
  ): Promise<ListTagsForResourceCommandOutput> {
    const listTagsForResourceInput: ListTagsForResourceCommandInput = {
      resourceArn: logGroupArn,
    }

    const command = new ListTagsForResourceCommand(listTagsForResourceInput)
    return client.send(command)
  }

  private async processLogGroup(
    client: CloudWatchLogsClient,
    integration: Integration,
    orgId: number,
    logGroup: IAwsCloudWatchLogGroup,
    tags: string[],
  ): Promise<void> {
    const {
      logGroupArn,
      logGroupClass: className,
      logGroupName: logName,
      storedBytes,
      creationTime,
    } = logGroup
    const longSize = BigInt(storedBytes)
    const date = new Date(creationTime)

    const response = await this.listLogGroupTags(client, logGroupArn)

    if (!isEmpty(response.tags)) {
      const data = await this.createAwsCloudWatchReportData(
        integration,
        orgId,
        logGroupArn,
        className,
        logName,
        longSize,
        date,
        response.tags,
        tags,
      )

      await this.prisma.awsCloudWatchReport.createMany({
        data,
        skipDuplicates: true,
      })
    }
  }

  private async createAwsCloudWatchReportData(
    integration: Integration,
    orgId: number,
    logGroupArn: string,
    className: string,
    logName: string,
    longSize: bigint,
    date: Date,
    logGroupTags: { [key: string]: string },
    tags: string[],
  ): Promise<Prisma.AwsCloudWatchReportCreateManyInput[]> {
    const data: Prisma.AwsCloudWatchReportCreateManyInput[] = []

    for (const tag of tags) {
      if (logGroupTags[tag]) {
        const tagKey = tag
        const tagValue = logGroupTags[tag]

        const tagId = await this.tagService.findOrCreateTag(
          orgId,
          tagKey,
          tagValue,
          integration.provider,
        )

        this.logger.log({
          describe: '_createAwsCloudWatchReportData',
          integrationId: integration.id,
          orgId,
          logGroupArn,
          className,
          logName,
          tagId,
          longSize,
          date,
        })

        data.push({
          integrationId: integration.id,
          orgId,
          logGroupArn,
          className,
          logName,
          tagId,
          longSize,
          date,
        })
      }
    }

    return data
  }

  private async listLogGroupsFromAWS(
    cloudWatchLogsClient: CloudWatchLogsClient,
  ): Promise<Array<any>> {
    const logGroups: Array<any> = []
    let nextToken: string | undefined = undefined

    do {
      const params: DescribeLogGroupsCommandInput = {
        nextToken,
      }

      const command = new DescribeLogGroupsCommand(params)
      const response = await cloudWatchLogsClient.send(command)

      nextToken = response.nextToken

      logGroups.push(...response.logGroups)
    } while (nextToken)
    return logGroups
  }
}
