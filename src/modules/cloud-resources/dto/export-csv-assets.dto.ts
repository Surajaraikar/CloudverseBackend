import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { ArgsType, Field } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@ArgsType()
export class ExportCsvAssetsDto {
  @IsOptional()
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @IsOptional()
  @Field(() => ResourceTypeEnum, { nullable: true })
  category?: ResourceTypeEnum
}
