import { IsInt, IsOptional, IsString, Max } from 'class-validator'

export class GetDynamoDBTableNameDto {
  @IsOptional()
  @IsString()
  exclusiveStartTableName?: string

  @IsOptional()
  @IsInt()
  @Max(100)
  limit?: number = 100

  constructor(exclusiveStartTableName?: string, limit?: number) {
    this.exclusiveStartTableName = exclusiveStartTableName
    this.limit = limit
  }

  toAwsParams() {
    return {
      ExclusiveStartTableName: this.exclusiveStartTableName,
      Limit: this.limit,
    }
  }
}
