import { Field } from '@nestjs/graphql'
import { ArgsType } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { JobInfoWhereUniqueInput } from '../../../@generated/prisma-nestjs-graphql/job-info/job-info-where-unique.input'
import { JobInfoUpdateInput } from './update-job-info.input'

@ArgsType()
export class UpdateOneJobInfoArgs {
  @Field(() => JobInfoUpdateInput, { nullable: false })
  @Type(() => JobInfoUpdateInput)
  data!: JobInfoUpdateInput

  @Field(() => JobInfoWhereUniqueInput, { nullable: false })
  @Type(() => JobInfoWhereUniqueInput)
  where!: JobInfoWhereUniqueInput
}
