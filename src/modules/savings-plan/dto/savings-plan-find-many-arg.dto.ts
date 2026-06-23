import { PaginationConstant } from '@common/constants/pagination.constant'
import { DateRange } from '@common/entities/date-range.entity'
import { Order } from '@common/graphql/order/order'
import { OrderDirection } from '@common/graphql/order/order-direction'
import {
  ArgsType,
  Field,
  InputType,
  Int,
  registerEnumType,
} from '@nestjs/graphql'
import { IsPositive, Min, ValidateNested } from 'class-validator'
import { SavingsPlanFilter } from './savings-plan-summary.dto'

enum SavingPlanOrderByField {
  identity = 'identity',
  type = 'type',
  instanceFamily = 'instanceFamily',
  commitment = 'commitment',
  state = 'state',
  netSavings = 'netSavings',
  integrationName = 'integrationName',
  integrationId = 'integrationId',
  utilizationPercent = 'utilizationPercent',
}

registerEnumType(SavingPlanOrderByField, { name: 'SavingPlanOrderByField' })

@InputType()
class SavingsPlanOrderBy extends Order {
  @Field(() => SavingPlanOrderByField)
  field: SavingPlanOrderByField
}

@ArgsType()
export class SavingsPlanFindManyArg {
  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  @Min(0)
  skip: number

  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  @IsPositive()
  take: number

  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange

  @Field(() => SavingsPlanOrderBy, {
    nullable: true,
    defaultValue: {
      field: SavingPlanOrderByField.utilizationPercent,
      direction: OrderDirection.asc,
    },
  })
  orderBy?: SavingsPlanOrderBy

  @Field(() => Boolean, { nullable: true, defaultValue: false })
  isFetchAll?: boolean

  @ValidateNested()
  @Field(() => SavingsPlanFilter, { nullable: true })
  filter?: SavingsPlanFilter
}
