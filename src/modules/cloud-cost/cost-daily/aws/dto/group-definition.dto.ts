import { GroupDefinitionType } from '@aws-sdk/client-cost-explorer'
import { IsNotEmpty, IsString } from 'class-validator'

export class GroupDefinitionDto {
  @IsNotEmpty()
  @IsString()
  Type: GroupDefinitionType | string

  @IsNotEmpty()
  @IsString()
  Key: string
}
