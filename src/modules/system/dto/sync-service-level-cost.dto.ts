import { IsOptional, IsPositive, IsInt, Min, Max } from 'class-validator'
import { Type } from 'class-transformer'

export class SyncServiceLevelCostDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  @Min(1)
  @Max(365)
  days?: number = 7
}
