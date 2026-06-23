import { Injectable } from '@nestjs/common'
import { CreateJobScheduleInput } from '../../job-schedule/dto/create-job-schedule.input'
import { ScheduleJobType } from '../../../common/enums/schedule-job-types.enum'

@Injectable()
export class CronicleJobConfigFactory {
  getName(type: ScheduleJobType): string {
    switch (type) {
      case ScheduleJobType.DISCOVERY:
        return `[Auto discovery] System`
      case ScheduleJobType.PULL_COST:
        return `[Pull cost] System`
      case ScheduleJobType.RECOMMENDATION:
        return `[Recommendation] System`
      case ScheduleJobType.RESOURCE_METRICS:
        return `[Resource Metrics] System`
      case ScheduleJobType.CUSTOM_RECOMMENDATION_GENERATION:
        return `[Custom Recommendation] System`
      case ScheduleJobType.THRESHOLD_OBSERVATION:
        return `[Threshold Observation] System`
      default:
        return 'System'
    }
  }

  getDailyConfig(
    orgId: number,
    objectId: number,
    type: ScheduleJobType,
    minutes: number[] = [0],
    hours: number[] = [4],
    timezone: string = 'Asia/Ho_Chi_Minh',
  ): CreateJobScheduleInput {
    const frequency = 'daily'
    return {
      integrationId: objectId,
      name: this.getName(type),
      description: 'This is automatically created for new integration.',
      jobType: type.toString(),
      timezone,
      timing: {
        frequency,
        hours,
        minutes,
      },
    }
  }
}
