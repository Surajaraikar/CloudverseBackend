import { ObjectType, Field } from '@nestjs/graphql'

@ObjectType()
class NetUnblendedCost {
  @Field(() => String)
  Amount: string

  @Field(() => String)
  Unit: string
}

@ObjectType()
class Metrics {
  @Field(() => NetUnblendedCost)
  NetUnblendedCost: NetUnblendedCost
}

@ObjectType()
export class GroupDataDetail {
  @Field(() => [String])
  Keys: string[]

  @Field(() => Metrics)
  Metrics: Metrics
}

@ObjectType()
export class GroupDataAwsConsole {
  @Field(() => GroupDataDetail)
  Groups: GroupDataDetail[]
}
