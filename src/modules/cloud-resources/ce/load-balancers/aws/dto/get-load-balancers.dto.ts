import { Type } from 'class-transformer'
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator'

export class GetLoadBalancersDto {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => String)
  loadBalancerNames?: string[]

  @IsOptional()
  @IsString()
  marker?: string

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(400)
  pageSize?: number = 400

  constructor(
    loadBalancerNames?: string[],
    marker?: string,
    pageSize?: number,
  ) {
    this.loadBalancerNames = loadBalancerNames
    this.marker = marker
    this.pageSize = pageSize
  }

  toAwsParams() {
    return {
      LoadBalancerNames: this.loadBalancerNames,
      Marker: this.marker,
      PageSize: this.pageSize,
    }
  }
}
