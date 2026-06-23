import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@InputType()
export class DoCallbackInput {
  @Field(() => String, { nullable: false })
  @IsString()
  code: string

  @Field(() => String, { nullable: false })
  @IsString()
  callbackToken: string
}
