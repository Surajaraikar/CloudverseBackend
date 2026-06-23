import { Resolver } from '@nestjs/graphql'
import { RdsParamGroupService } from './rds-param-group.service'

@Resolver('RdsParamGroup')
export class RdsParamGroupResolver {
  constructor(private readonly rdsParamGroupService: RdsParamGroupService) {}
}
