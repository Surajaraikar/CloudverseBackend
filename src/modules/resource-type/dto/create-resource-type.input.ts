import { ResourceTypeCreateInput } from './../../../@generated/prisma-nestjs-graphql/resource-type/resource-type-create.input'
import { Field, InputType, Int } from '@nestjs/graphql'
import { IsNotEmpty } from 'class-validator'

@InputType()
export class CreateResourceTypeInput extends ResourceTypeCreateInput {
  @IsNotEmpty()
  @Field(() => String)
  name: string

  @IsNotEmpty()
  @Field(() => Int)
  categoryId: number
}
