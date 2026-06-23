import { InputType } from '@nestjs/graphql'

@InputType()
export class FindAllJobSchedulesCronicleInput {
  objectId?: string
  jobTypes?: string[]
  orgId?: number
}
