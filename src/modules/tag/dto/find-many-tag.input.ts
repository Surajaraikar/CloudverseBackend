import { InputType, Field } from '@nestjs/graphql'

@InputType()
export class FindManyTagQuery {
  @Field(() => String, { nullable: true })
  searchValue?: string
}
