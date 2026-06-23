import { ArgsType, InputType, Field, Int } from '@nestjs/graphql'
import { ScopeTypeEnum } from '@common/enums/scope-type.enum'
import { ScopeOperatorEnum } from '@common/enums/scope-operator.enum'

@InputType()
class ScopeFilterDetail {
  @Field(() => ScopeTypeEnum, { nullable: false })
  type: ScopeTypeEnum

  @Field(() => ScopeOperatorEnum, { nullable: false })
  operator: ScopeOperatorEnum

  @Field(() => [Int], { nullable: false })
  values: number[]
}

@ArgsType()
export class ScopeFilterDto {
  @Field(() => [ScopeFilterDetail], { nullable: false })
  data: ScopeFilterDetail[]
}
