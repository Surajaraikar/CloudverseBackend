import { Resolver } from '@nestjs/graphql'
import { SpotInstance } from './entities/spot-instance.entity'
import { SpotInstanceService } from './spot-instance.service'

@Resolver(() => SpotInstance)
export class SpotInstanceResolver {
  constructor(private readonly spotInstanceService: SpotInstanceService) {}
}
