import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EventBulkUploadErrorEntity {
  @Field(() => Int)
  rowNumber!: number

  @Field(() => String)
  message!: string
}
