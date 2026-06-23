import { Dimension, MatchOption } from '@aws-sdk/client-cost-explorer'
import { IsEnum, IsNotEmpty, IsString } from 'class-validator'

export class DimensionValuesDto {
  @IsNotEmpty()
  @IsEnum(Dimension)
  Key: Dimension

  @IsNotEmpty()
  @IsString({ each: true })
  Values?: string[]

  @IsNotEmpty()
  @IsEnum(MatchOption, { each: true })
  MatchOptions: MatchOption[]
}
