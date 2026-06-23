import { Resolver } from '@nestjs/graphql'
import { NetworkInterfaceService } from './network-interface.service'
import { NetworkInterface } from './entities/network-interface.entity'
@Resolver(() => NetworkInterface)
export class NetworkInterfaceResolver {
  constructor(
    private readonly networkInterfaceService: NetworkInterfaceService,
  ) {}
}
