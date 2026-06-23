import { Resolver } from '@nestjs/graphql'
import { GlobalAddress } from './entities/global-address.entity'
import { GlobalAddressService } from './global-address.service'

@Resolver(() => GlobalAddress)
export class GlobalAddressResolver {
  constructor(private readonly globalAddressService: GlobalAddressService) {}
}
