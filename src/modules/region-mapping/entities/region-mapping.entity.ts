import { RegionMapping as RegionMappingModel } from '../../../@generated/prisma-nestjs-graphql/region-mapping/region-mapping.model'
import { ObjectType } from '@nestjs/graphql'

@ObjectType()
export class RegionMapping extends RegionMappingModel {}
