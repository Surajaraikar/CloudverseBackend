import { IsOptional, IsString } from 'class-validator'

export class GetElastiBeanstalkEnvDto {
  @IsOptional()
  @IsString()
  nextToken?: string

  constructor(nextToken?: string) {
    this.nextToken = nextToken
  }

  toAwsParams() {
    return {
      NextToken: this.nextToken,
    }
  }
}
