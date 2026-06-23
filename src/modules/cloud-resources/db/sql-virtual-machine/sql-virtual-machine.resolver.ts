import { Resolver } from '@nestjs/graphql'
import { SqlVirtualMachine } from './entities/sql-virtual-machine.entity'

@Resolver(() => SqlVirtualMachine)
export class SqlVirtualMachineResolver {
  constructor() {}
}
