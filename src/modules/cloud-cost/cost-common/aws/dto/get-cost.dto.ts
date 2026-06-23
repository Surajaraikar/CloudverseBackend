import {
  Expression,
  Granularity,
  GroupDefinition,
} from '@aws-sdk/client-cost-explorer'
import { Type } from 'class-transformer'
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator'
import { ExpressionDto } from './expression.dto'
import { GroupDefinitionDto } from './group-definition.dto'

export class GetCostDto {
  @IsNotEmpty()
  @IsEnum(Granularity)
  granularity: Granularity

  @IsNotEmpty()
  @IsString({ each: true })
  metrics: string[]

  @IsNotEmpty()
  @IsString()
  startDate: string

  @IsNotEmpty()
  @IsString()
  endDate: string

  @IsOptional()
  @IsString()
  nextPageToken?: string

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => GroupDefinitionDto)
  groupBy?: GroupDefinition[]

  @IsOptional()
  @ValidateNested()
  @Type(() => ExpressionDto)
  filter?: Expression

  constructor(
    granularity: Granularity,
    metrics: string[],
    startDate: string,
    endDate: string,
    nextPageToken?: string,
    groupBy?: GroupDefinition[],
    filter?: Expression,
  ) {
    this.granularity = granularity
    this.metrics = metrics
    this.startDate = startDate
    this.endDate = endDate
    this.nextPageToken = nextPageToken
    this.groupBy = groupBy
    this.filter = filter
  }

  toAwsParams() {
    return {
      Granularity: this.granularity,
      Metrics: this.metrics,
      TimePeriod: {
        Start: this.startDate,
        End: this.endDate,
      },
      NextPageToken: this.nextPageToken,
      GroupBy: this.groupBy,
      Filter: this.filter,
    }
  }
}
