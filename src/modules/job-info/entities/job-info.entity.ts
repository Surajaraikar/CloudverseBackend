import { ObjectType } from '@nestjs/graphql'
import { JobInfo as JobInfoModel } from '../../../@generated/prisma-nestjs-graphql/job-info/job-info.model'

@ObjectType()
export class JobInfo extends JobInfoModel {}
