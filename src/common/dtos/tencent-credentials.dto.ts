import { IsNotEmpty, IsString } from 'class-validator'

export class TencentCredentialsDto {
  @IsNotEmpty()
  @IsString()
  secretId: string

  @IsNotEmpty()
  @IsString()
  secretKey: string
}
