import { Tag } from '@aws-sdk/client-ec2'
import { Type } from 'class-transformer'
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator'
import { AwsRegionsEnum } from '../../../../../common/enums/aws-regions.enum'
import { TagDto } from './tag.dto'

export class CreateTagDto {
  @IsNotEmpty()
  @IsEnum(AwsRegionsEnum)
  region: AwsRegionsEnum

  @IsNotEmpty()
  @IsString({ each: true })
  resources: string[]

  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => TagDto)
  tags: Tag[]

  @IsOptional()
  resourceArns?: string[]

  constructor(
    region: AwsRegionsEnum,
    resources: string[],
    tags: Tag[],
    resourceArns?: string[],
  ) {
    this.region = region
    this.resources = resources
    this.tags = tags
    this.resourceArns = resourceArns
  }

  toAwsParams() {
    return {
      Resources: this.resources,
      Tags: this.tags,
    }
  }
}
