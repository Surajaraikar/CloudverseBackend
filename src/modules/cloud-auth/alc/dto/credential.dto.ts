import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class AlcCredentialsDto {
  @IsNotEmpty()
  @IsString()
  accessKeyId: string

  @IsNotEmpty()
  @IsString()
  accessKeySecret: string

  @IsOptional()
  @IsString()
  type?: string
}
