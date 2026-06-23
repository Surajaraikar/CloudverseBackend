import {
  Logger,
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common'
import _ from 'lodash'
import { Integration } from '@prisma/client'
import { ConfigService } from '@nestjs/config'

import { HttpUtils, IntegrationUtils, PlatformIAMUtils } from '@utils'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { ScheduleJobInterface } from '@common/interfaces/schedule-job.interface'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { JobRunBySystem } from '@common/constants/job-run-by-system.constant'

import { CronicleJobModel } from './entities/cronicle-job.model'
import { JobScheduleModel } from './entities/job-schedule.entity'
import { JobRecordModel } from './entities/job-record.entity'
import {
  CreateJobScheduleInput,
  CreateReportJobScheduleInput,
  CreateScheduleReportJobScheduleInput,
} from './dto/create-job-schedule.input'
import {
  EventTiming,
  CreateJobScheduleCronicleInput,
} from './dto/create-job-schedule-cronicle.input'
import { SchedulerTimingInterface } from './dto/job-timing.dto'
import {
  UpdateJobScheduleInput,
  UpdateScheduleReportJobScheduleInput,
} from './dto/update-job-schedule.input'
import { DeleteJobScheduleInput } from './dto/delete-job-schedule.input'
import { FindAllJobRecordsInput } from './dto/findall-job-records.input'
import { TriggerJobScheduleInput } from './dto/trigger-job-schedule.input'
import { FindallJobSchedulesInput } from './dto/findall-job-schedules.input'
import { FindAllJobSchedulesCronicleInput } from './dto/findall-job-schedules-cronicle.input'
import { PrismaService } from '../prisma/prisma.service'
import { PluginEnum } from './enums/plugin.enum'

@Injectable()
export class JobScheduleService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  private readonly logger = new Logger(JobScheduleService.name)

  async create(dto: CreateJobScheduleCronicleInput): Promise<CronicleJobModel> {
    return await HttpUtils.postJson(
      `${process.env.SCHEDULER_HOST}/schedules`,
      dto,
      null,
    )
  }

  private async findAll(dto: FindAllJobSchedulesCronicleInput) {
    const { objectId, jobTypes, orgId } = dto
    //TODO: REMEMBER TO FILTER
    return await HttpUtils.getJson(
      `${process.env.SCHEDULER_HOST}/schedules`,
      { objectId, jobTypes, orgId },
      null,
    )
  }

  async findAllScheduleJob(
    orgId: number,
    dto: FindallJobSchedulesInput,
    isDeleted = false,
    jobTypes?: ScheduleJobType[],
  ): Promise<JobScheduleModel[]> {
    const { integrationId } = dto
    const integration = await this.prisma.integration.findFirst({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        id: integrationId,
        isDeleted,
      },
    })
    if (!integration)
      throw new BadRequestException(
        `Find All ScheduleJob ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${integrationId}`,
      )

    const results = await this.findAll({
      objectId: integrationId.toString(),
      jobTypes,
    })

    return results
      .map((item) => {
        const {
          id,
          name,
          timezone,
          status,
          jobData: { integrationId, rawTiming },
          createdAt,
          jobType,
          variants,
        } = item
        return {
          id,
          name,
          timezone,
          timing: rawTiming,
          status,
          integrationId,
          jobData: item.jobData,
          jobType,
          createdAt,
          scheduleJobId: variants?.id,
        }
      })
      .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1))
  }

  async findOneIntegration(orgId: number, id: number): Promise<Integration> {
    let integration: Integration
    try {
      integration = await this.prisma.integration.findFirst({
        where: {
          id,
          ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
          isDeleted: false,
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
        `JobScheduleService find One Integration ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${id}`,
      )

    return integration
  }

  async findAllJobRecords(
    user: CurrentUserInterface,
    dto: FindAllJobRecordsInput,
  ): Promise<JobRecordModel> {
    const { integrationId } = dto
    const { orgId, accessToken } = user

    await this.findOneIntegration(orgId, integrationId)

    const results = await this.findAllRunRecordsApi(integrationId, [
      ScheduleJobType.DISCOVERY,
      ScheduleJobType.PULL_COST,
    ])

    return await this.transformJobRecords(orgId, accessToken, results)
  }

  async transformJobRecords(
    orgId: number,
    accessToken: any,
    results: any,
  ): Promise<JobRecordModel> {
    const emails = results
      .map((item) =>
        item?.variants?.runBy !== 'SYSTEM' ? item?.variants?.runBy : '',
      )
      .filter((email) => !!email)
    const emailUnique = _.uniqWith(emails, _.isEqual)
    const userInfos = await PlatformIAMUtils.getUserInfoByEmails(
      orgId,
      emailUnique,
      accessToken,
    )

    return results
      .map((item) => {
        //TODO: Remind Kuls Run by field
        // Use tupe for the item
        const { variants, createdBy, ...responseData } = item
        const { data, error, runBy } = variants
        const runType = runBy !== 'SYSTEM' ? 'Manual' : 'Scheduled'
        return {
          ...responseData,
          results: data,
          runBy: userInfos[runBy] || JobRunBySystem,
          runType,
          error: typeof error === 'string' ? error : null,
        }
      })
      .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1))
  }

  async createExternalScheduleJob(
    orgId: number,
    username: string,
    createJobScheduleInput: CreateJobScheduleInput,
    orgName?: string,
  ): Promise<CronicleJobModel> {
    const { integrationId, timing, name, description, jobType, timezone } =
      createJobScheduleInput
    const { startDate, endDate } = timing
    const category = process.env.SCHEDULER_JOB_CATEGORY
    const integration = await this.prisma.integration.findFirst({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        id: integrationId,
      },
    })
    if (!integration)
      throw new BadRequestException(
        `Create External Schedule Job ${ErrorMessage.INTEGRATION_NOT_FOUND} id: ${integrationId}`,
      )

    const timingFormatted = JobScheduleService.formatScheduleTiming(timing)

    return this.create({
      name,
      description,
      jobType,
      categoryCronicle: category,
      objectId: integrationId.toString(),
      jobData: {
        integrationId,
        createdBy: username,
        rawTiming: timing,
        orgName: orgName || orgId.toString(),
        objectName: integration.name,
        startDate,
        endDate,
      },
      timezone,
      timing: timingFormatted,
    })
  }

  createScheduleReportJob(
    orgId: number,
    username: string,
    createJobScheduleInput: CreateScheduleReportJobScheduleInput,
    orgName?: string,
  ): Promise<CronicleJobModel> {
    const { reportDefinitionId, name, description, timezone, timing } =
      createJobScheduleInput

    const timingFormatted = JobScheduleService.formatScheduleTiming(timing)

    const { CLOUD_PROVIDER_DRIVER_HOST, CLOUD_PROVIDER_DRIVER_INTERNAL_HOST } =
      process.env

    const reportHost =
      CLOUD_PROVIDER_DRIVER_INTERNAL_HOST || CLOUD_PROVIDER_DRIVER_HOST

    return this.create({
      categoryCronicle: process.env.SCHEDULED_REPORT_JOB_CATEGORY,
      name,
      description: description || 'This is scheduled report job.',
      objectId: reportDefinitionId.toString(),
      jobType: ScheduleJobType.SCHEDULED_REPORT,
      jobData: {
        createdBy: username,
        rawTiming: timing,
        orgName: orgName || orgId.toString(),
        method: 'POST',
        url: `${reportHost}/report-framework/report`,
        headers: `User-Agent: Cronicle/1.0\nContent-Type: application/json\nx-user-id:${process.env.USER_CALLBACK}`,
        data: JSON.stringify({
          orgId,
          id: reportDefinitionId,
        }),
      },
      plugin: PluginEnum.HTTP_REQUEST,
      timezone: timezone || 'UTC', // ? IANA standard timezone,
      timing: timingFormatted,
    })
  }

  async createReportJob(
    orgId: number,
    username: string,
    createJobScheduleInput: CreateReportJobScheduleInput,
    orgName?: string,
  ): Promise<CronicleJobModel> {
    const { objectId, timing, name, description, jobType, timezone } =
      createJobScheduleInput

    const job = await this.findOneJobSchedule(orgId, jobType)
    if (job) {
      this.logger.log('Statistic job existed')
      return null
    }

    const { startDate, endDate } = timing
    const category = process.env.SCHEDULER_JOB_CATEGORY

    const timingFormatted = JobScheduleService.formatScheduleTiming(timing)

    return await this.create({
      name,
      description,
      jobType,
      categoryCronicle: category,
      objectId: objectId.toString(),
      jobData: {
        objectId,
        createdBy: username,
        rawTiming: timing,
        orgName: orgName || orgId.toString(),
        objectName: orgName || orgId.toString(),
        startDate,
        endDate,
      },
      timezone,
      timing: timingFormatted,
    })
  }

  public static formatScheduleTiming(
    timing: SchedulerTimingInterface,
  ): EventTiming {
    if (!timing) return undefined
    const { hours, minutes } = timing
    let { days, weekdays, months, frequency } = timing

    if (frequency === 'WEEKLY' && !weekdays?.length) {
      weekdays = [1]
    }

    return {
      days,
      hours,
      minutes,
      weekdays,
      months,
    }
  }

  private async findAllRunRecordsApi(objectId: number, jobTypes: string[]) {
    return await HttpUtils.getJson(
      `${process.env.SCHEDULER_HOST}/job-records`,
      { objectId: objectId.toString(), jobTypes },
      null,
    )
  }

  async triggerScheduleJob(
    orgId: number,
    username: string,
    dto: TriggerJobScheduleInput,
  ) {
    const { id } = dto
    await HttpUtils.postJson(
      `${process.env.SCHEDULER_HOST}/schedules/${id}/run`,
      {
        createdBy: username,
      },
      null,
    )
    return {
      message: 'Job triggered',
    }
  }

  async triggerSystemScheduleJob(
    orgId: number,
    username: string,
    integrationId: number,
  ) {
    const jobs = await this.findAllScheduleJob(
      orgId,
      { integrationId },
      false,
      [ScheduleJobType.DISCOVERY, ScheduleJobType.PULL_COST],
    )
    const systemJobs = jobs.filter(
      (job) => job?.jobData?.createdBy === 'SYSTEM',
    )

    for (const job of systemJobs) {
      const { id } = job
      await this.triggerScheduleJob(orgId, username, { id })
    }
    return {
      message: 'Jobs triggered.',
    }
  }

  async updateDiscoveryJob(
    orgId: number,
    dto: UpdateJobScheduleInput,
  ): Promise<JobScheduleModel> {
    const { id, name, timezone, timing, jobType, description, status } = dto
    const timingFormatted = JobScheduleService.formatScheduleTiming(timing)
    return await HttpUtils.putJson(
      `${process.env.SCHEDULER_HOST}/schedules/${id}`,
      {
        name,
        description,
        jobType,
        timezone,
        enabled:
          status !== undefined ? (status === 'ACTIVE' ? 1 : 0) : undefined,
        timing: timingFormatted,
        jobData: {
          rawTiming: timing,
        },
      },
      {},
    )
  }

  async deleteDiscoveryJob(
    orgId: number,
    deleteJobScheduleInput: DeleteJobScheduleInput,
  ): Promise<JobScheduleModel> {
    const { id } = deleteJobScheduleInput
    return await HttpUtils.deleteJson(
      `${process.env.SCHEDULER_HOST}/schedules/${id}`,
      null,
      null,
    )
  }

  async deleteDiscoveryJobByObject(
    objectId: string,
  ): Promise<JobScheduleModel> {
    return await HttpUtils.deleteJson(
      `${process.env.SCHEDULER_HOST}/schedules/`,
      { objectId },
      null,
    )
  }

  async updateManyDiscoveryJobs(
    orgId: number,
    updateManyJobSchedulesInput: [UpdateJobScheduleInput],
  ) {
    for (const jobInput of updateManyJobSchedulesInput) {
      await this.updateDiscoveryJob(orgId, jobInput)
    }
    return {
      message: 'Updated',
    }
  }

  /**
   * Deletes all discovery jobs associated with a given integration ID.
   *
   * @param {number} orgId - The ID of the organization.
   * @param {number} integrationId - The ID of the integration.
   * @return {Promise<void>} A Promise that resolves when all discovery jobs have been deleted.
   */
  async deleteAllScheduledJobsByIntegration(
    orgId: number,
    integrationId: number,
    isDeleted = true,
  ) {
    const jobs = await this.findAllScheduleJob(
      orgId,
      { integrationId },
      isDeleted,
    )
    if (!jobs.length) {
      throw new Error('No schedules found')
    }

    const { integrationId: objectId } = jobs[0]

    this.deleteDiscoveryJobByObject(objectId.toString()).catch((e) => {
      this.logger.error(e)
    })
  }

  async findOneJobSchedule(
    objectId: number,
    jobType: string,
  ): Promise<ScheduleJobInterface> {
    return await HttpUtils.getJson(
      `${
        process.env.SCHEDULER_HOST
      }/schedules/types/${jobType}/objects/${objectId.toString()}`,
      {},
      null,
    )
  }

  async findAllJobRecordsByObjectId(
    user: CurrentUserInterface,
    objectId: number,
  ): Promise<JobRecordModel> {
    const { orgId, accessToken } = user

    const results = await this.findAllRunRecordsApi(objectId, [
      ScheduleJobType.POLICY,
    ])
    return await this.transformJobRecords(orgId, accessToken, results)
  }

  async findAllPolicyIdFromJobByOrg(orgId: number): Promise<number[]> {
    const scheduleJobPolicys: ScheduleJobInterface[] = await this.findAll({
      jobTypes: [ScheduleJobType.POLICY],
      orgId,
    })
    return scheduleJobPolicys.map((item) => Number.parseInt(item?.objectId))
  }

  // report framework
  async updateScheduleReportJob(
    orgId: number,
    dto: UpdateScheduleReportJobScheduleInput,
  ) {
    const { id, name, timezone, timing, description, status } = dto
    const timingFormatted = JobScheduleService.formatScheduleTiming(timing)
    return await HttpUtils.putJson(
      `${process.env.SCHEDULER_HOST}/schedules/${id}`,
      {
        name,
        description,
        timezone,
        enabled:
          status !== undefined ? (status === 'ACTIVE' ? 1 : 0) : undefined,
        timing: timingFormatted,
        jobData: {
          rawTiming: timing,
        },
      },
      {},
    )
  }
}
