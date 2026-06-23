import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class GcpManyProjectsConfigsDto {
  @IsNotEmpty()
  @IsString()
  billingAccountId: string

  @IsNotEmpty()
  @IsArray()
  projectIds: string[]

  @IsNotEmpty()
  @IsString()
  datasetName: string

  @IsOptional()
  @IsString()
  billingProjectId?: string
}
