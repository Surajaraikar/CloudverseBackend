import { Resolver } from '@nestjs/graphql'
import { BlobStorage } from './entities/blob-storage.entity'

@Resolver(() => BlobStorage)
export class BlobStorageResolver {
  constructor() {}
}
