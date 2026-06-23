import { IsNotEmpty, IsString } from 'class-validator'

export class GcpServiceAccountDto {
  @IsNotEmpty()
  @IsString()
  serviceAccount: string
}
