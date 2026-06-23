import { TagMapping as TagMappingModel } from './../../../@generated/prisma-nestjs-graphql/tag-mapping/tag-mapping.model'
import { ObjectType } from '@nestjs/graphql'

@ObjectType()
export class TagMappingEntity extends TagMappingModel {}
