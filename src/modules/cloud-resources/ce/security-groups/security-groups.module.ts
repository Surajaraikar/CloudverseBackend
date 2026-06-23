import { AwsCeSecurityGroupService } from './aws/aws.service'
import { Module } from '@nestjs/common'
import { SecurityGroupsService } from './security-groups.service'
import { SecurityGroupsResolver } from './security-groups.resolver'
import { AlcCeSecurityGroupService } from './alc/alc.service'
import { AzureCeSecurityGroupService } from './azure/azure.service'
import { HuaweiCeSecurityGroupService } from './huawei/huawei.service'
import { TccCeSecurityGroupService } from './tcc/tcc.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [
    SecurityGroupsResolver,
    SecurityGroupsService,
    AwsCeSecurityGroupService,
    AzureCeSecurityGroupService,
    AlcCeSecurityGroupService,
    HuaweiCeSecurityGroupService,
    TccCeSecurityGroupService,
  ],
  exports: [SecurityGroupsService],
})
export class SecurityGroupsModule {}
