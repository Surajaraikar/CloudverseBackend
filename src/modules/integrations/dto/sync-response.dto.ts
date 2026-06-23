import { Field, ObjectType } from '@nestjs/graphql'
import { SyncServiceStatusDto } from '../../job-schedule/entities/job-record.entity'
import { QueueResponseMessageInterface } from '../../queue/dto/queue-response-message.interface'

export enum ScheduleJobStatusEnum {
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

export interface ServiceStatusInterface {
  count: number
  data: string[]
}

export interface SyncResultsInterface {
  servicesDiscovered: ServiceStatusInterface
  servicesUpdated: ServiceStatusInterface
  servicesDeleted: ServiceStatusInterface
}

@ObjectType()
export class SyncResultsType {
  @Field(() => SyncServiceStatusDto)
  servicesDiscovered: ServiceStatusInterface

  @Field(() => SyncServiceStatusDto)
  servicesUpdated: ServiceStatusInterface

  @Field(() => SyncServiceStatusDto)
  servicesDeleted: ServiceStatusInterface
}

export interface DiscoveryResponseInterface
  extends QueueResponseMessageInterface {
  schedulerJobId?: string
  data?: SyncResultsInterface
  status: ScheduleJobStatusEnum
}
