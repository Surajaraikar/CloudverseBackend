import { Resolver } from '@nestjs/graphql'
import { SubnetsService } from './subnets.service'
import { Subnet } from './entities/subnet.entity'

@Resolver(() => Subnet)
export class SubnetsResolver {
  constructor(private readonly subnetsService: SubnetsService) {}
}
