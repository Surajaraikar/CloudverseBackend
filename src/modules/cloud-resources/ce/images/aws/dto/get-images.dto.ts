import { Type } from 'class-transformer'
import { IsArray, IsOptional, ValidateNested } from 'class-validator'

export class GetImagesDto {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  imageIds?: string[]

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  owners?: string[]

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  executableUsers?: string[]

  @IsOptional()
  @Type(() => Boolean)
  includeDeprecated?: boolean

  constructor(
    imageIds?: string[],
    owners?: string[],
    executableUsers?: string[],
    includeDeprecated?: boolean,
  ) {
    this.imageIds = imageIds
    this.owners = owners
    this.executableUsers = executableUsers
    this.includeDeprecated = includeDeprecated
  }

  toAwsParams() {
    return {
      ImageIds: this.imageIds,
      Owners: this.owners,
      ExecutableUsers: this.executableUsers,
      IncludeDeprecated: this.includeDeprecated,
    }
  }
}
