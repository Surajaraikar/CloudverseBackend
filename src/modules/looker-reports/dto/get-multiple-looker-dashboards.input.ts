import { ArgsType, Field, InputType } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator'
import GraphQLJSON from 'graphql-type-json'

@InputType()
export class DashboardRequest {
  @Field(() => String, { nullable: false })
  @IsString()
  id: string

  @Field(() => GraphQLJSON, { nullable: true })
  @IsOptional()
  attributes?: object
}

@ArgsType()
export class GetMultipleLookerDashboardsInput {
  @Field(() => [DashboardRequest], { nullable: false })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DashboardRequest)
  dashboards: DashboardRequest[]
}
