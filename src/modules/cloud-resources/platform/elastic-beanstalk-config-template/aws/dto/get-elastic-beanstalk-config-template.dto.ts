import { IsOptional, IsString } from 'class-validator'

export class GetElastiBeanstalkConfigTemplateDto {
  @IsOptional()
  @IsString()
  AppName?: string
  EnvironmentName?: string

  constructor(AppName?: string, EnvironmentName?: string) {
    this.AppName = AppName
    this.EnvironmentName = EnvironmentName
  }

  toAwsParams() {
    return {
      ApplicationName: this.AppName,
      EnvironmentName: this.EnvironmentName,
    }
  }
}
