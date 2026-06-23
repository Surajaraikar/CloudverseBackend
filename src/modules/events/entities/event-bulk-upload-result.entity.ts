import { Field, Int, ObjectType } from '@nestjs/graphql'
import { EventBulkUploadErrorEntity } from './event-bulk-upload-error.entity'

@ObjectType()
export class EventBulkUploadResultEntity {
  @Field(() => Int)
  total!: number

  @Field(() => Int)
  created!: number

  @Field(() => Int)
  updated!: number

  @Field(() => Int)
  failed!: number

  @Field(() => [EventBulkUploadErrorEntity])
  errors!: EventBulkUploadErrorEntity[]
}
