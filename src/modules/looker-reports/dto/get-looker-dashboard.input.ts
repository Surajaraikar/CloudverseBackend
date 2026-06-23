import { ArgsType, Field } from '@nestjs/graphql'
import { IsOptional, IsString } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'

@ArgsType()
export class GetLookerDashboardInput {
  @Field(() => String, { nullable: false })
  @IsString()
  id: string

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  attributes?: object
}
