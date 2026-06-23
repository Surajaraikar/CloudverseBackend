import { Field, InputType } from '@nestjs/graphql'
import { IsOptional, IsString } from 'class-validator'

@InputType()
export class GetAzureSubscriptionsInput {
  @Field(() => String, { nullable: false })
  @IsString()
  billingAccountId: string

  @Field(() => String, { nullable: false })
  @IsString()
  tenantId: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  clientId?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  clientSecret?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  subscriptionId?: string
}
