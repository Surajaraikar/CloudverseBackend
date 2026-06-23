import { Resolver } from '@nestjs/graphql'
import { SecurityGroupsService } from './security-groups.service'
import { SecurityGroup } from './entities/security-group.entity'

@Resolver(() => SecurityGroup)
export class SecurityGroupsResolver {
  constructor(private readonly securityGroupsService: SecurityGroupsService) {}
}
