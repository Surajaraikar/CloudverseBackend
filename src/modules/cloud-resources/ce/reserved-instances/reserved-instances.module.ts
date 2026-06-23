import { Module } from '@nestjs/common'
import { ReservedInstancesService } from './reserved-instances.service'
import { ReservedInstancesResolver } from './reserved-instances.resolver'
import { AwsCeReservedInstanceService } from './aws/aws.service'
import { AzureCeReservedInstanceService } from './azure/azure.service'
import { AlcCeReservedInstanceService } from './alc/alc.service'
import { TccCeReservedInstanceService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    ReservedInstancesResolver,
    ReservedInstancesService,
    AwsCeReservedInstanceService,
    AzureCeReservedInstanceService,
    AlcCeReservedInstanceService,
    TccCeReservedInstanceService,
  ],
  exports: [ReservedInstancesService],
})
export class ReservedInstancesModule {}
