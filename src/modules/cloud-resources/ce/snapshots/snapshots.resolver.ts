import { Resolver } from '@nestjs/graphql'
import { SnapshotsService } from './snapshots.service'
import { Snapshot } from './entities/snapshot.entity'

@Resolver(() => Snapshot)
export class SnapshotsResolver {
  constructor(private readonly snapshotsService: SnapshotsService) {}
}
