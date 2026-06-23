import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsOptional, IsPositive } from 'class-validator'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ArgsType()
export class DescribeClusterPodsStatusArgs {
  @Field(() => [Int], { nullable: true })
  @IsPositive({ each: true })
  @IsOptional()
  containerIds?: Array<number>

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providers?: Array<CloudProvider>

  // TODO: implement the orderBy
  // orderBy: GraphQLJSON
}
