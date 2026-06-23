import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { ObjectType } from '@nestjs/graphql'
import { PersistentVolumesEntity } from './pv.entity'

@ObjectType()
export class PersistentVolumesConnection extends PaginatedAbstraction(
  PersistentVolumesEntity,
) {}
