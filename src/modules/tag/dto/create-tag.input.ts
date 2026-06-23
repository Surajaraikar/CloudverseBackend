import { TagCreateInput } from '../../../@generated/prisma-nestjs-graphql/tag/tag-create.input'
import { InputType } from '@nestjs/graphql'

@InputType()
export class CreateTagInput extends TagCreateInput {}
