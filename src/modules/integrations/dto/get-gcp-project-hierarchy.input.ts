import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@InputType()
export class GetGcpProjectHierarchy {
  @Field(() => String, { nullable: false })
  @IsString()
  billingAccountId: string

  @Field(() => String, { nullable: false })
  @IsString()
  datasetName: string

  @Field(() => String, { nullable: false })
  @IsString()
  billingProjectId: string
}
