import { Resolver } from '@nestjs/graphql'
import { DataShare } from './entities/data-share.entity'

@Resolver(() => DataShare)
export class DataShareResolver {
  constructor() {}
}
