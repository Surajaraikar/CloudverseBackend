import {
  SyncResultsInterface,
  SyncResultsType,
} from '../../integrations/dto/sync-response.dto'

import { Field, Int, ObjectType } from '@nestjs/graphql'
import GraphQLJSON from 'graphql-type-json'

@ObjectType()
export class SyncServiceStatusDto {
  @Field(() => Int)
  count: number

  @Field(() => GraphQLJSON, { nullable: true })
  data: string[]
}

@ObjectType()
export class JobRecordModel {
  @Field(() => Int, { nullable: false })
  id: string

  @Field(() => String, { nullable: false })
  status: string

  @Field(() => String, { nullable: false })
  createdAt: string

  @Field(() => String, { nullable: false })
  runType: string

  @Field(() => GraphQLJSON, { nullable: true })
  runBy: object

  @Field(() => SyncResultsType, { nullable: true })
  results?: SyncResultsInterface

  @Field(() => String, { nullable: true })
  error?: string
}
