import { Resolver } from '@nestjs/graphql'
import { S3GlacierVault } from './entities/s3-glacier-vault.entity'

@Resolver(() => S3GlacierVault)
export class S3GlacierVaultResolver {
  constructor() {}
}
