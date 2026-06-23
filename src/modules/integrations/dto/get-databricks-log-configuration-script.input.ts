import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@InputType()
export class GetDatabricksLogDeliveryConfigurationScriptInput {
  @Field(() => String, { nullable: false })
  @IsString()
  databricksCredentialId: string

  @Field(() => String, { nullable: false })
  @IsString()
  databricksStorageConfigId: string
}
