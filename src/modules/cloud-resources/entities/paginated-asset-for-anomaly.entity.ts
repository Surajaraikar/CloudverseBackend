import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '../../../common/abstractions/paginated.abstraction'
import { AnomalyResourceData } from './anomaly-resource-data.entity'

@ObjectType()
export class PaginatedAssetForAnomaly extends PaginatedAbstraction(
  AnomalyResourceData,
) {}
