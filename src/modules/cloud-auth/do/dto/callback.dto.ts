import { IsNotEmpty, IsString } from 'class-validator'

export class DOCallbackDto {
  @IsNotEmpty()
  @IsString()
  code: string

  @IsNotEmpty()
  @IsString()
  callbackToken: string
}
