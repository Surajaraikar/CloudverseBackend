import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AzureSubscriptionsDto {
  @Field(() => [AzureSubscriptionInfo], { nullable: true })
  subscriptions: AzureSubscriptionInfo[]

  @Field(() => String, { nullable: true })
  errorMessage?: string
}

@ObjectType()
export class AzureSubscriptionInfo {
  @Field(() => String, { nullable: true })
  subscriptionId?: string

  @Field(() => String, { nullable: true })
  subscriptionName?: string

  @Field(() => Boolean, { nullable: true })
  isAvailable?: boolean
}
