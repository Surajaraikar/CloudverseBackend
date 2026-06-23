import { Module } from '@nestjs/common'
import { OrganizationTagConditionResolver } from '@modules/organization-tag-condition/organization-tag-condition.resolver'
import { OrganizationTagConditionService } from '@modules/organization-tag-condition/organization-tag-condition.service'

@Module({
  providers: [
    OrganizationTagConditionResolver,
    OrganizationTagConditionService,
  ],
  exports: [OrganizationTagConditionService],
})
export class OrganizationTagConditionModule {}
