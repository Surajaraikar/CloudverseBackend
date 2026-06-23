import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class AzureCredentialsDto {
  @IsNotEmpty()
  @IsString()
  tenantId: string

  @IsNotEmpty()
  @IsString()
  subscriptionId: string

  @IsOptional()
  @IsString()
  clientId?: string

  @IsOptional()
  @IsString()
  clientSecret?: string
}
