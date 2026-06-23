import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ArgsType()
export class LoadDataTransferDto {
  @Field(() => String, { nullable: true })
  @IsOptional()
  startDate?: string

  @Field(() => String, { nullable: true })
  @IsOptional()
  endDate?: string

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providers?: CloudProvider[]
}
