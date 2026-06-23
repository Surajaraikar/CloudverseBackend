import { AzureCeRegionService } from './azure/azure.service'
import { Module } from '@nestjs/common'
import { RegionsService } from './regions.service'
import { RegionsResolver } from './regions.resolver'
import { AwsCeRegionService } from './aws/aws.service'
import { DoCeRegionService } from './do/do.service'
import { GcpCeRegionService } from './gcp/gcp.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    RegionsResolver,
    RegionsService,
    AwsCeRegionService,
    DoCeRegionService,
    GcpCeRegionService,
    AzureCeRegionService,
  ],
  exports: [RegionsService],
})
export class RegionsModule {}
