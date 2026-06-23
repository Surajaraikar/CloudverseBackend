import { BadRequestException, UseGuards } from '@nestjs/common'
import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql'
import { JobScheduleService } from './job-schedule.service'
import { CreateJobScheduleInput } from './dto/create-job-schedule.input'
import { CurrentUser } from '../../common/decorators/current-user.decorator'
import { CurrentUserInterface } from '../../common/interfaces/current-user.interface'
import { FindallJobSchedulesInput } from './dto/findall-job-schedules.input'
import { JobScheduleModel } from './entities/job-schedule.entity'
import { JobRecordModel } from './entities/job-record.entity'
import { FindAllJobRecordsInput } from './dto/findall-job-records.input'
import { CronicleJobModel } from './entities/cronicle-job.model'
import { JobOutput } from '../../common/dtos/job.ouput'
import { TriggerJobScheduleInput } from './dto/trigger-job-schedule.input'
import { UpdateJobScheduleInput } from './dto/update-job-schedule.input'
import { DeleteJobScheduleInput } from './dto/delete-job-schedule.input'
import { Permissions } from '../../common/decorators/permissions.decorator'
import {
  ACTION,
  PermissionsGuard,
  RESOURCE,
} from '../../common/guards/permissions.guard'
import { ScheduleJobType } from '../../common/enums/schedule-job-types.enum'

@Resolver(() => CronicleJobModel)
export class JobScheduleResolver {
  constructor(private readonly jobScheduleService: JobScheduleService) {}

  @Permissions(ACTION.ADD, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Mutation(() => CronicleJobModel, { name: 'createScheduleJob' })
  createScheduleJob(
    @Args('createJobScheduleInput')
    createJobScheduleInput: CreateJobScheduleInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    const { days, hours, minutes, weekdays } = createJobScheduleInput.timing
    if (!(days || hours || minutes || weekdays)) {
      throw new BadRequestException('Invalid schedule timing data')
    }

    return this.jobScheduleService.createExternalScheduleJob(
      user.orgId,
      user.email,
      createJobScheduleInput,
      user.orgName,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Query(() => [JobScheduleModel], { name: 'scheduleJobs' })
  async findAllScheduleJobs(
    @Args('findAllJobSchedulesInput')
    findAllJobSchedulesInput: FindallJobSchedulesInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.jobScheduleService.findAllScheduleJob(
      user.orgId,
      findAllJobSchedulesInput,
      false,
      [ScheduleJobType.DISCOVERY, ScheduleJobType.PULL_COST],
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Query(() => [JobRecordModel], { name: 'scheduleJobRecords' })
  async findAllScheduleJobRecords(
    @Args('findAllJobRecordsInput')
    findAllJobRecordsInput: FindAllJobRecordsInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.jobScheduleService.findAllJobRecords(
      user,
      findAllJobRecordsInput,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobOutput, { name: 'triggerScheduleJob' })
  async triggerScheduleJob(
    @Args('triggerJobScheduleInput')
    triggerJobScheduleInput: TriggerJobScheduleInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.jobScheduleService.triggerScheduleJob(
      user.orgId,
      user.email,
      triggerJobScheduleInput,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobOutput, { name: 'triggerSystemScheduleJob' })
  async triggerSystemScheduleJob(
    @Args({ name: 'integrationId', type: () => Int }) integrationId: number,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.jobScheduleService.triggerSystemScheduleJob(
      user.orgId,
      user.email,
      integrationId,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobScheduleModel, { name: 'updateScheduleJob' })
  updateScheduleJob(
    @Args('updateJobScheduleInput')
    updateJobScheduleInput: UpdateJobScheduleInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.jobScheduleService.updateDiscoveryJob(
      user.orgId,
      updateJobScheduleInput,
    )
  }

  @Permissions(ACTION.DELETE, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobScheduleModel, { name: 'deleteScheduleJob' })
  deleteScheduleJob(
    @Args('deleteJobScheduleInput')
    deleteJobScheduleInput: DeleteJobScheduleInput,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.jobScheduleService.deleteDiscoveryJob(
      user.orgId,
      deleteJobScheduleInput,
    )
  }

  @Permissions(ACTION.MODIFY, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Mutation(() => JobOutput, { name: 'updateManyScheduleJobs' })
  updateManyScheduleJobs(
    @Args({
      name: 'updateManyScheduleJobsInput',
      type: () => [UpdateJobScheduleInput],
    })
    updateManyJobSchedulesInput: [UpdateJobScheduleInput],
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return this.jobScheduleService.updateManyDiscoveryJobs(
      user.orgId,
      updateManyJobSchedulesInput,
    )
  }

  @Permissions(ACTION.VIEW, RESOURCE.JOB)
  @UseGuards(PermissionsGuard)
  @Query(() => [JobRecordModel], { name: 'scheduleJobRecordsByObjectId' })
  async findAllScheduleJobRecordsByObjectId(
    @Args({ name: 'objectId', type: () => Int })
    objectId: number,
    @CurrentUser() user: CurrentUserInterface,
  ) {
    return await this.jobScheduleService.findAllJobRecordsByObjectId(
      user,
      objectId,
    )
  }
}
