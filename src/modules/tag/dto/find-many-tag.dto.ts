import { ArgsType, Field } from '@nestjs/graphql'
import { FindManyTagArgs } from '../../../@generated/prisma-nestjs-graphql/tag/find-many-tag.args'
@ArgsType()
export class FindManyTagDto extends FindManyTagArgs {
  @Field(() => String, { nullable: true })
  searchValue?: string

  @Field(() => [], { nullable: true })
  precondition?: any[]
}
