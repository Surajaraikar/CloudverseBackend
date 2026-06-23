import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class CreateThresholdSettingTenantOutput {
  @Field(() => String, { nullable: true })
  message?: string
}
