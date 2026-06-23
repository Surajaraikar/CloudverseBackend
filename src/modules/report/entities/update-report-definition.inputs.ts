import { Field, InputType, Int, OmitType, PartialType } from '@nestjs/graphql'
import { CreateReportDefinitionInput } from './create-report-definition.inputs'

@InputType()
export class UpdateReportDefinitionInput extends PartialType(
  OmitType(CreateReportDefinitionInput, ['category']),
) {
  @Field(() => Int)
  id!: number
}
