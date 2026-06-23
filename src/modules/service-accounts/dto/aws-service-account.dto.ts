import { IsNotEmpty, IsString } from 'class-validator'

export class AwsServiceAccountDto {
  @IsNotEmpty()
  @IsString()
  uri: string
}
