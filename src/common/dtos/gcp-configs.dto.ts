import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class GcpConfigsDto {
  @IsNotEmpty()
  @IsString()
  billingAccountId: string

  @IsNotEmpty()
  @IsString()
  projectId: string

  @IsNotEmpty()
  @IsString()
  datasetName: string

  @IsOptional()
  @IsString()
  billingProjectId?: string
}
