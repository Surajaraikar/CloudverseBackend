import { ArgsType, Field } from '@nestjs/graphql'

@ArgsType()
export class GetCloudResourceDetailDto {
  @Field(() => String, { nullable: true })
  cloudId?: string

  @Field(() => String, { nullable: true })
  cloudName?: string
}
