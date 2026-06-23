import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class OpenApiResponseCommon {
  @Field(() => Number)
  statusCode: number

  @Field(() => String)
  message: string

  @Field()
  data?: any

  @Field(() => String, { defaultValue: new Date().toISOString() })
  timestamp: string
}
