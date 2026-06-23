import { IsOptional, IsString } from 'class-validator'

export class GetDBOptionGroupDto {
  @IsOptional()
  @IsString()
  marker?: string

  constructor(marker?: string) {
    this.marker = marker
  }

  toAwsParams() {
    return {
      Marker: this.marker,
    }
  }
}
