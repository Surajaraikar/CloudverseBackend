import { Field, InputType } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { IsOptional, ValidateNested } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'
import { IntegrationCreateInput } from '../../../@generated/prisma-nestjs-graphql/integration/integration-create.input'
import { CloudCredentials } from '../constants/credentials.constant'
import { CloudProviderConfig } from '../constants/provider.constant'

@InputType()
export class CreateIntegrationInput extends IntegrationCreateInput {
  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  @ValidateNested()
  @Type((e) => CloudProviderConfig[e.object.provider])
  variant?: any

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  @ValidateNested()
  @Type((e) => CloudCredentials[e.object.provider])
  credentials?: any
}
