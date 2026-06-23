import { Field, InputType } from '@nestjs/graphql'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'

@InputType()
export class CallbackIntegrationDto {
  @Field(() => CloudProvider, { nullable: false })
  @IsNotEmpty()
  @IsEnum(CloudProvider)
  provider: CloudProvider

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  data?: object
}
