import {
  ArgsType,
  Field,
  InputType,
  Int,
  registerEnumType,
} from '@nestjs/graphql'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { PaginationConstant } from '@common/constants/pagination.constant'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ValidateNested, IsOptional, IsPositive } from 'class-validator'
import { DateRange } from '@common/entities/date-range.entity'
import { Type } from 'class-transformer'
import { ReportGranularityType } from '@prisma/client'

enum ReservationOrderField {
  reservationName = 'reservationName',
  subscriptionId = 'subscriptionId',
  accountName = 'accountName',
  service = 'service',
  instanceType = 'instanceType',
  hoursPurchased = 'hoursPurchased',
  hoursUsed = 'hoursUsed',
  percentage = 'percentage',
  netSavings = 'netSavings',
  status = 'status',
  scope = 'scope',
  numberOfInstances = 'numberOfInstances',
}

registerEnumType(ReservationOrderField, {
  name: 'ReservationOrderField',
})

@InputType()
export class RiSummaryFilter {
  @IsOptional()
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @IsOptional()
  @Field(() => [Int], { nullable: true })
  @IsPositive({ each: true })
  integrationId?: number[]

  @IsOptional()
  @Field(() => [String], { nullable: true })
  serviceNames?: string[]

  @IsOptional()
  @Field(() => [String], { nullable: true })
  instanceTypes?: string[]

  @IsOptional()
  @Field(() => [String], { nullable: true })
  status?: string[]

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsPositive()
  id?: number
}

@ArgsType()
export class RiSummaryArg {
  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange

  @IsOptional()
  @ValidateNested()
  @Type(() => RiSummaryFilter)
  @Field(() => RiSummaryFilter, { nullable: true })
  filter?: RiSummaryFilter
}

@InputType()
class ReservationOrderBy {
  @Field(() => ReservationOrderField, {
    defaultValue: ReservationOrderField.percentage,
  })
  field: ReservationOrderField

  @Field(() => OrderDirection, { defaultValue: OrderDirection.desc })
  direction: OrderDirection
}

@InputType()
export class ReservationListInput {
  @Field(() => Date)
  fromDate: Date

  @Field(() => Date)
  toDate: Date

  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_TAKE })
  take: number

  @Field(() => Int, { defaultValue: PaginationConstant.DEFAULT_SKIP })
  skip: number

  @Field(() => Boolean, { nullable: true, defaultValue: false })
  isFetchAll?: boolean

  @Field(() => [ReservationOrderBy], {
    defaultValue: [
      {
        field: ReservationOrderField.percentage,
        direction: OrderDirection.asc,
      },
    ],
  })
  orderBy: ReservationOrderBy[]

  @IsOptional()
  @ValidateNested()
  @Type(() => RiSummaryFilter)
  @Field(() => RiSummaryFilter, { nullable: true })
  filter?: RiSummaryFilter
}

@ArgsType()
export class ReservationUtilizationInput {
  @Field(() => DateRange)
  @ValidateNested()
  period: DateRange

  @IsOptional()
  @ValidateNested()
  @Type(() => RiSummaryFilter)
  @Field(() => RiSummaryFilter, { nullable: true })
  filter?: RiSummaryFilter

  @Field(() => ReportGranularityType, {
    defaultValue: ReportGranularityType.MONTHLY,
  })
  granularity: ReportGranularityType
}
