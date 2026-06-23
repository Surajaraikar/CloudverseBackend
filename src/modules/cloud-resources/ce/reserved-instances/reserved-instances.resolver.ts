import { Resolver } from '@nestjs/graphql'
import { ReservedInstancesService } from './reserved-instances.service'
import { ReservedInstance } from './entities/reserved-instance.entity'

@Resolver(() => ReservedInstance)
export class ReservedInstancesResolver {
  constructor(
    private readonly reservedInstancesService: ReservedInstancesService,
  ) {}
}
