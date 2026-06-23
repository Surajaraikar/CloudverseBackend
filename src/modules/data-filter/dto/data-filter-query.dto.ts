import { Field, InputType } from '@nestjs/graphql'

@InputType()
export class DataFilterQueryDto {
  @Field(() => String, { nullable: true })
  searchValue?: string
}
