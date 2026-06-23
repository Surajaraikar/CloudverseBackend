import { Test, TestingModule } from '@nestjs/testing'
import { PrismaService } from '../../../prisma/prisma.service'
import { AzurePurchasePlanningVmRecommendationService } from './purchase-planning-azure.service'

describe('GcpIdleVmRecommendationService', () => {
  let recommendation: AzurePurchasePlanningVmRecommendationService
  let prismaService: PrismaService
  let module: TestingModule

  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [PrismaService, AzurePurchasePlanningVmRecommendationService],
    }).compile()

    recommendation = module.get<AzurePurchasePlanningVmRecommendationService>(
      AzurePurchasePlanningVmRecommendationService,
    )

    prismaService = module.get<PrismaService>(PrismaService)
  })

  afterEach(async () => {
    await module.close()
  })

  it('should be defined', () => {
    expect(recommendation).toBeDefined()
  })

  describe('fetchAll', () => {
    it('should return a recommendation', async () => {
      const integration = await prismaService.integration.findFirst({
        where: {
          id: 1,
          orgId: 2,
          isDeleted: false,
        },
      })

      const recommendations = await recommendation.fetchAll(integration)
      console.log('recommendations :>> ', recommendations)
    })
  })
})
