import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class AwsConfigsDto {
  @IsNotEmpty()
  @IsString()
  roleArn: string

  @IsOptional()
  @IsString()
  handshakeId?: string
}
