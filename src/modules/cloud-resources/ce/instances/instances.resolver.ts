import { Resolver } from '@nestjs/graphql'
import { InstancesService } from './instances.service'
import { Instance } from './entities/instance.entity'

@Resolver(() => Instance)
export class InstancesResolver {
  constructor(private readonly instancesService: InstancesService) {}
}
