import { Module } from '@nestjs/common'
import { SavingsPlanResolver } from './savings-plan.resolver'
import { SavingsPlanService } from './savings-plan.service'

@Module({
  providers: [SavingsPlanResolver, SavingsPlanService],
  exports: [],
})
export class SavingsPlanModule {}
