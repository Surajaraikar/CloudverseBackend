import { Field } from '@nestjs/graphql'
import { InputType } from '@nestjs/graphql'
import { Int } from '@nestjs/graphql'
import { CostDailyUQ_CostDaily_JobId_CloudId_StartDateCompoundUniqueInput } from './cost-daily-uq-cost-daily-job-id-cloud-id-start-date-compound-unique.input'

@InputType()
export class CostDailyWhereUniqueInput {
  @Field(() => Int, { nullable: true })
  id?: number

  @Field(
    () => CostDailyUQ_CostDaily_JobId_CloudId_StartDateCompoundUniqueInput,
    { nullable: true },
  )
  UQ_CostDaily_JobId_CloudId_StartDate?: CostDailyUQ_CostDaily_JobId_CloudId_StartDateCompoundUniqueInput
}
