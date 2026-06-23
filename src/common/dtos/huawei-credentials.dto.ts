import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class HuaweiCredentialsDto {
  @IsNotEmpty()
  @IsString()
  accessKey: string

  @IsOptional()
  @IsString()
  secretKey: string
}
