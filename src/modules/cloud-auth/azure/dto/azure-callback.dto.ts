import { IsNotEmpty, IsString } from 'class-validator'

export class AzureCallbackDto {
  @IsNotEmpty()
  @IsString()
  code: string

  @IsNotEmpty()
  @IsString()
  callbackToken: string
}
