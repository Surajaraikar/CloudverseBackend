import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class GetAttachedCloudResourceDetailDto {
  @Field(() => Int, { nullable: false })
  id: number
}
