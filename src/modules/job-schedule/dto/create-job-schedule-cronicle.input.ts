import { InputType } from '@nestjs/graphql'

export type EventTiming = {
  years?: Array<number>
  months?: Array<number>
  days?: Array<number>
  weekdays?: Array<number>
  hours?: Array<number>
  minutes?: Array<number>
}

export type JobDataType = {
  [key: string]: any

  integrationId?: number

  objectId?: number

  createdBy: string

  rawTiming: any

  orgName?: string

  objectName?: string

  startDate?: string

  endDate?: string
}

@InputType()
export class CreateJobScheduleCronicleInput {
  name: string

  description?: string

  // THIS IS CURRENTLY FOR INTEGRATION ID
  objectId: string

  jobType?: string

  categoryCronicle: string

  jobData: JobDataType

  timezone: string

  timing?: EventTiming

  // Test
  plugin?: string
}
