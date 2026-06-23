import { Injectable, Logger } from '@nestjs/common'
import { ReportDefinition } from '@prisma/client'

import { ReportFrequencyEnum } from '@common/enums/report-frequency.enum'
import { JobScheduleService } from '@modules/job-schedule/job-schedule.service'
import { CronicleJobModel } from '@modules/job-schedule/entities/cronicle-job.model'
import { SchedulerTimingInterface } from '@modules/job-schedule/dto/job-timing.dto'
import { CreateScheduleReportJobScheduleInput } from '@modules/job-schedule/dto/create-job-schedule.input'
import { UpdateScheduleReportJobScheduleInput } from '@modules/job-schedule/dto/update-job-schedule.input'

import { ReportUtils } from '../utils/report.utils'
import { ReportDefinitionFrequencyInput } from '../entities/report-definition-frequency.inputs'

// Interfaces
interface CreateReportDefinitionJobDto {
  reportId: number
  reportName: string
  orgId: number
  username: string
  frequency: ReportDefinitionFrequencyInput
  orgName?: string
}

interface UpdateReportDefinitionJobDto {
  report: ReportDefinition
}

interface UpdateReportDefinitionJobStatusDto {
  report: ReportDefinition
  status: 'ACTIVE' | 'INACTIVE'
}

@Injectable()
export class ReportJobSchedulerService {
  private logger = new Logger(this.constructor.name)

  constructor(private readonly jobScheduleService: JobScheduleService) {}

  public async createSchedule(
    params: CreateReportDefinitionJobDto,
  ): Promise<CronicleJobModel> {
    const { orgId, username, orgName, reportId, reportName, frequency } = params

    const createJobScheduleInput: CreateScheduleReportJobScheduleInput = {
      reportDefinitionId: reportId,
      name: `[${orgId}-${orgName}][Report] ${reportName}`,
      timing: this.buildJobScheduleInput(frequency),
    }
    this.logger.log(`[Rp: ${reportId}] Create schedule job`)

    const schedule = await this.jobScheduleService.createScheduleReportJob(
      orgId,
      username,
      createJobScheduleInput,
      orgName,
    )
    this.logger.log(`[SUCCESS] [Rp: ${reportId}] Created schedule job`)

    return schedule
  }

  public async updateSchedule(params: UpdateReportDefinitionJobDto) {
    const {
      report: { id, orgId, name, frequency, scheduleJobId },
    } = params
    this.logger.log(`[START] [Rp: ${id}] Update schedule job`)

    const updateInput: UpdateScheduleReportJobScheduleInput = {
      id: scheduleJobId,
      name,
      timing: this.buildJobScheduleInput(
        frequency as unknown as ReportDefinitionFrequencyInput,
      ),
    }

    const result = await this.jobScheduleService.updateScheduleReportJob(
      orgId,
      updateInput,
    )
    this.logger.log(`[SUCCESS] [Rp: ${id}] Updated schedule job`)

    return result
  }

  public async updateScheduleStatus(
    params: UpdateReportDefinitionJobStatusDto,
  ) {
    const {
      report: { id, orgId, scheduleJobId },
      status,
    } = params
    this.logger.log(
      `[Rp: ${id}] Update schedule job enabled status -> ${status}`,
    )

    const updateInput: UpdateScheduleReportJobScheduleInput = {
      id: scheduleJobId,
      status,
    }
    const result = await this.jobScheduleService.updateScheduleReportJob(
      orgId,
      updateInput,
    )
    this.logger.log(`[SUCCESS] [Rp: ${id}] Updated schedule job enabled status`)

    return result
  }

  public async deleteSchedule() {
    throw new Error('Method not implemented.')
  }

  // private methods
  private buildJobScheduleInput(
    frequency: ReportDefinitionFrequencyInput,
  ): SchedulerTimingInterface {
    const { value, timing } = frequency

    switch (value) {
      case ReportFrequencyEnum.DAILY:
        return { hours: [23], minutes: [30] }

      case ReportFrequencyEnum.WEEKLY: {
        return ReportUtils.calculateNextWeeklySchedule(timing)
      }
      case ReportFrequencyEnum.MONTHLY:
        return ReportUtils.calculateNextMonthlySchedule(timing)
      default:
        throw new Error('Invalid frequency')
    }
  }
}
