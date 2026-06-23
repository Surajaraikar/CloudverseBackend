import { SchedulerTimingInterface } from '../../modules/job-schedule/dto/job-timing.dto'

export interface ScheduleJobInterface {
  id: number

  scheduleId?: string

  objectId: string

  integrationId: number

  name: string

  timing: SchedulerTimingInterface

  timezone: string

  jobType: string

  jobData: any

  status: string

  createdAt: string
}
