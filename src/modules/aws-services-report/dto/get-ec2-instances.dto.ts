import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsEnum, IsNumber, IsOptional } from 'class-validator'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@ArgsType()
export class GetEc2InstancesDto {
  @Field(() => Int, { nullable: false })
  @IsNumber()
  orgId: number

  @Field(() => AwsRegionsEnum, { nullable: true })
  @IsEnum(() => AwsRegionsEnum)
  @IsOptional()
  region?: AwsRegionsEnum
}
