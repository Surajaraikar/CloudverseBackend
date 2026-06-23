import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator'

export class GetS3GlacierVaultDto {
  @IsString()
  accountId?: string

  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(10)
  @Max(100)
  limit?: number = 100

  constructor(accountId: string, marker?: string, limit?: number) {
    this.accountId = accountId
    this.marker = marker
    this.limit = limit
  }

  toAwsParams() {
    return {
      accountId: this.accountId,
      marker: this.marker,
      limit: this.limit,
    }
  }
}
