import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class DoCredentialsDto {
  @IsNotEmpty()
  @IsString()
  accessToken: string

  @IsOptional()
  @IsString()
  refreshToken?: string

  @IsOptional()
  @IsString()
  expiration: Date
}
