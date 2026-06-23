import { Field, ObjectType } from '@nestjs/graphql'
import { IsOptional, IsString } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
export class ServiceAccount {
  @Field(() => GraphQLJSON, {
    description: 'Example field (placeholder)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  uri: string

  @Field(() => GraphQLJSON, {
    description: 'Example field (placeholder)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  email: string
}
