import { IsNumber, IsString } from 'class-validator'

export class IntegrationDataDto {
  @IsString()
  type: string

  @IsNumber()
  value: string
}
