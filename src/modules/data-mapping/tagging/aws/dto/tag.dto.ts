import { IsOptional, IsString } from 'class-validator'

export class TagDto {
  @IsOptional()
  @IsString()
  Key?: string

  @IsOptional()
  @IsString()
  Value?: string
}

export class TagLowerCaseDto {
  @IsOptional()
  @IsString()
  key?: string

  @IsOptional()
  @IsString()
  value?: string
}

export class AWSTagKeyTagValueDto {
  @IsOptional()
  @IsString()
  TagKey?: string

  @IsOptional()
  @IsString()
  TagValue?: string
}
