import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetFileSystemDto {
  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(100)
  maxItems?: number = 100

  @IsOptional()
  @Type(() => String)
  fileSystemId?: string

  @IsOptional()
  @IsString()
  creationToken?: string

  constructor(
    marker?: string,
    maxItems?: number,
    fileSystemId?: string,
    creationToken?: string,
  ) {
    this.marker = marker
    this.maxItems = maxItems
    this.fileSystemId = fileSystemId
    this.creationToken = creationToken
  }

  toAwsParams() {
    return {
      Marker: this.marker,
      MaxItems: this.maxItems,
      FileSystemId: this.fileSystemId,
      CreationToken: this.creationToken,
    }
  }
}
