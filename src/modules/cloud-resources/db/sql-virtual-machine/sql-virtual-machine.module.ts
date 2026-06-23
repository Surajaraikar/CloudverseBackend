import { Module } from '@nestjs/common'
import { SqlVirtualMachineService } from './sql-virtual-machine.service'
import { SqlVirtualMachineResolver } from './sql-virtual-machine.resolver'
import { AzureDBSQLVirtualMachineService } from './azure/azure.service'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    SqlVirtualMachineResolver,
    SqlVirtualMachineService,
    AzureDBSQLVirtualMachineService,
  ],
  exports: [SqlVirtualMachineService],
})
export class SqlVirtualMachineModule {}
