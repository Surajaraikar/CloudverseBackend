import { Type } from 'class-transformer'
import { IsNotEmpty, IsString, ValidateNested } from 'class-validator'
import { AwsConfigsInterface } from '../../../../common/interfaces/aws-configs.interface'
import { AwsConfigsDto } from '../../../../common/dtos/aws-configs.dto'

export class AwsCallbackDto {
  @IsNotEmpty()
  @IsString()
  id: number

  @IsNotEmpty()
  @IsString()
  name: string

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => AwsConfigsDto)
  variant: AwsConfigsInterface
}
