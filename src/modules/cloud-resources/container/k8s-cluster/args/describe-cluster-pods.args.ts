import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { PaginationArgs } from '@common/graphql/pagination/pagination.args'
import {
  IsEnum,
  IsOptional,
  IsPositive,
  IsString,
  Length,
  ValidateNested,
} from 'class-validator'
import { Type } from 'class-transformer'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ClusterPodFilterStatus } from '@common/enums/container-enums/container-pod-filter-status.enum'

@InputType()
export class DescribePodsFitlerDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @IsEnum(CloudProvider, { each: true })
  @Field(() => [CloudProvider], { nullable: true })
  provider?: CloudProvider[]

  @IsOptional()
  @IsEnum(ClusterPodFilterStatus, { each: true })
  @Field(() => [ClusterPodFilterStatus], { nullable: true })
  status?: ClusterPodFilterStatus[]
}

export type DescribePodsFitlerType = {
  search?: string | undefined
  provider?: CloudProvider[] | undefined
  status?: ClusterPodFilterStatus[] | undefined
}

@ArgsType()
export class DescribeClusterPodsArgs extends PaginationArgs {
  @Field(() => [Int], { nullable: true })
  @IsPositive({ each: true })
  @IsOptional()
  containerIds?: Array<number>

  @IsOptional()
  @ValidateNested()
  @Type(() => DescribePodsFitlerDto)
  @Field(() => DescribePodsFitlerDto, { nullable: true })
  filter?: DescribePodsFitlerType
}
