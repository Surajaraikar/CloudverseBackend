import { IsDate, IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class AwsCredentialsDto {
  @IsNotEmpty()
  @IsString()
  accessKeyId: string

  @IsNotEmpty()
  @IsString()
  secretAccessKey: string

  @IsOptional()
  @IsString()
  sessionToken?: string

  @IsOptional()
  @IsDate()
  expiration?: Date
}
