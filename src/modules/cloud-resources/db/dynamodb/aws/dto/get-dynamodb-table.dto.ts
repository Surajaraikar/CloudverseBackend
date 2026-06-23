import { IsString } from 'class-validator'

export class GetDynamoDBTableDto {
  @IsString()
  tableName: string

  constructor(tableName: string) {
    this.tableName = tableName
  }

  toAwsParams() {
    return {
      TableName: this.tableName,
    }
  }
}
