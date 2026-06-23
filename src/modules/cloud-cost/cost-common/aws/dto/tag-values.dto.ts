import { MatchOption } from '@aws-sdk/client-cost-explorer'
import { IsEnum, IsNotEmpty, IsString } from 'class-validator'

export class TagValuesDto {
  @IsNotEmpty()
  @IsString()
  Key: string

  @IsNotEmpty()
  @IsString({ each: true })
  Values: string[]

  @IsNotEmpty()
  @IsEnum(MatchOption, { each: true })
  MatchOptions: MatchOption[]
}
