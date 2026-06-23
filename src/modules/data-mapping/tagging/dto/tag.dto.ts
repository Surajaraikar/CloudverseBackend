import { IsOptional, IsString } from 'class-validator'

export class TagDto {
  @IsOptional()
  @IsString()
  Key?: string

  @IsOptional()
  @IsString()
  Value?: string
}
