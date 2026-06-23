import { Field, InputType } from '@nestjs/graphql'
import { IntegrationCreateInput } from '@generated/prisma-nestjs-graphql/integration/integration-create.input'
import GraphQLJSON from 'graphql-type-json'
import { IsOptional, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'
import { CloudCredentials } from '../constants/credentials.constant'
import { CreateIntegrationInputMapping } from '../constants/create-integrations-input.constant'

@InputType()
export class CreateManyIntegrationsInput extends IntegrationCreateInput {
  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  @ValidateNested()
  @Type((e) => CreateIntegrationInputMapping[e.object.provider])
  variant?: any

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  @ValidateNested()
  @Type((e) => CloudCredentials[e.object.provider])
  credentials?: any
}
