import { Test, TestingModule } from '@nestjs/testing'
import { ProductMappingService } from './product-mapping.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { ProductsSpendByProviderDto } from './dto/products-spend-by-provider.dto'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { CloudResourcesModule } from '@modules/cloud-resources/cloud-resources.module'
import { RecommendationsModule } from '@modules/recommendations/recommendations.module'
import { CommonServiceMappingModule } from '@modules/common-service-mapping/common-service-mapping.module'
import { CostDailyModule } from '@modules/cloud-cost/cost-daily/cost-daily.module'
import { SnapshotProductModule } from '@modules/snapshot-product/snapshot-product.module'
import config from '@configs/configuration'
import { SnapshotMappingDailyService } from '@modules/snapshot-resource/snapshot-mapping-daily.service'
import { HelperService } from '@modules/helper/helper.service'
import { CloudCostModule } from '@modules/cloud-cost/cloud-cost.module'
import { SavingsPlanService } from '@modules/savings-plan/savings-plan.service'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { AuditLogModule } from '@modules/audit-log/audit-log.module'
import { PrismaClient } from '@prisma/client'

jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(() => ({
    costDailyByProductDrilldown: {
      groupBy: jest.fn(),
    },
  })),
}))

describe('Snapshot common service', () => {
  let productMappingService: ProductMappingService
  let mockedPrismaClient: jest.Mocked<PrismaClient>
  const userId: number = 1

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        RedisCacheModule,
        CloudResourcesModule,
        CloudCostModule,
        RecommendationsModule,
        CostDailyModule,
        CommonServiceMappingModule,
        SnapshotProductModule,
        AuditLogModule,
        ConfigModule.forRoot({
          load: [config],
        }),
      ],
      providers: [
        ConfigService,
        HelperService,
        SnapshotMappingDailyService,
        SavingsPlanService,
        ProductMappingService,
        {
          provide: PrismaService,
          useValue: {
            costDailyByProductDrilldown: {
              groupBy: jest.fn(),
            },
          },
        },
      ],
    }).compile()

    productMappingService = module.get<ProductMappingService>(
      ProductMappingService,
    )

    mockedPrismaClient = new PrismaClient() as jest.Mocked<PrismaClient>
  })

  describe('product spends by provider', () => {
    const input: ProductsSpendByProviderDto = {
      period: { from: new Date(), to: new Date() },
    }

    it('get products spend by prodvider', async () => {
      ;(
        mockedPrismaClient.costDailyByCommonServiceDrilldown
          .groupBy as jest.Mock
      ).mockResolvedValue([])

      await productMappingService.getPerspectivesSpendByProvider(userId, input)
    })
  })
})
