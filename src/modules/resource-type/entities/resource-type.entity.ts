import { ResourceType as ResourceTypeModel } from './../../../@generated/prisma-nestjs-graphql/resource-type/resource-type.model'
import { ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ResourceType extends ResourceTypeModel {}
