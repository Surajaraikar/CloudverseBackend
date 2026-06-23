import { IsNotEmpty, IsString } from 'class-validator'

export class DatadogCredentialsDto {
  @IsNotEmpty()
  @IsString()
  site: string

  @IsNotEmpty()
  @IsString()
  apiKey: string

  @IsNotEmpty()
  @IsString()
  applicationKeyId: string

  @IsNotEmpty()
  @IsString()
  applicationKey: string
}
