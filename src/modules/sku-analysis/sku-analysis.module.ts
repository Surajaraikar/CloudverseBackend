import { Module } from '@nestjs/common'
import { HelperService } from '@modules/helper/helper.service'
import { SkuAnalysisService } from './sku-analysis.service'
import { SkuAnalysisResolver } from './sku-analysis.resolver'
import { SkuExplorerStrategyRegistry } from './strategies/sku-explorer.strategy'

@Module({
  providers: [
    SkuAnalysisResolver,
    SkuAnalysisService,
    HelperService,
    SkuExplorerStrategyRegistry,
  ],
})
export class SkuAnalysisModule {}
